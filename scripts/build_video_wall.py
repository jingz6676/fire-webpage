"""Build the real-robot wall as one decoder-friendly video.

Run from any directory with Python 3 and ffmpeg/ffprobe on PATH:
    python scripts/build_video_wall.py

The manifest retains the original row-major order and Drive provenance. Source
clips loop independently at their recorded speed, with no frozen-frame padding.
The browser may crop the sixteen tiles into a different responsive grid.
"""

import json
import math
from pathlib import Path
import subprocess


ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / "docs/video-wall.json"


def public_path(name):
    path = (ROOT / name).resolve()
    if not path.is_relative_to(ROOT / "assets"):
        raise ValueError(f"Expected a repository asset path: {name}")
    return path


def probe(path):
    return json.loads(subprocess.check_output([
        "ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", str(path)
    ]))


def main():
    manifest = json.loads(MANIFEST.read_text())
    grid, output = manifest["grid"], manifest["output"]
    items = sorted(manifest["items"], key=lambda item: (item["row"], item["column"]))
    positions = {(item["row"], item["column"]) for item in items}
    expected = {(row, col) for row in range(grid["rows"]) for col in range(grid["columns"])}
    if positions != expected or len(items) != len(expected):
        raise ValueError("The manifest must fill each grid position exactly once")
    if len({item["drive_id"] for item in items}) != len(items):
        raise ValueError("The wall must use distinct source recordings")
    if output["width"] != grid["columns"] * grid["tile_width"] or output["height"] != grid["rows"] * grid["tile_height"]:
        raise ValueError("Output dimensions must equal the full, gap-free grid")
    if output["frames"] != max(item["source_frames"] for item in items):
        raise ValueError("Output duration must preserve the longest source excerpt")

    # Bound decoder, scaler, and encoder concurrency for ordinary build hosts.
    command = ["ffmpeg", "-hide_banner", "-loglevel", "warning", "-y", "-filter_complex_threads", "1"]
    filters, layout = [], []
    for index, item in enumerate(items):
        source = public_path(item["source"])
        stream = next(stream for stream in probe(source)["streams"] if stream["codec_type"] == "video")
        rate_n, rate_d = map(int, stream["avg_frame_rate"].split("/"))
        if rate_n / rate_d != output["fps"] or int(stream["nb_frames"]) != item["source_frames"]:
            raise ValueError(f"Source timing changed: {item['source']}")
        if [stream["width"], stream["height"]] != manifest["source_frame_size"] or item["playback_speed"] != 1:
            raise ValueError(f"Source geometry or playback speed changed: {item['source']}")
        # Supply only enough repeats for the final duration. Finite repeats also
        # avoid unbounded upstream reads in older ffmpeg framesync implementations.
        repeats = math.ceil(output["frames"] / item["source_frames"]) - 1
        command += ["-threads", "1", "-stream_loop", str(repeats), "-i", str(source)]
        filters.append(
            f"[{index}:v]setpts=PTS-STARTPTS,"
            f"scale={grid['tile_width']}:{grid['tile_height']}:flags=lanczos,"
            f"setsar=1,format=yuv420p[tile{index}]"
        )
        layout.append(f"{item['column'] * grid['tile_width']}_{item['row'] * grid['tile_height']}")
    labels = "".join(f"[tile{index}]" for index in range(len(items)))
    filters.append(f"{labels}xstack=inputs={len(items)}:layout={'|'.join(layout)}:fill=black[wall]")
    video, poster = public_path(output["video"]), public_path(output["poster"])
    video.parent.mkdir(parents=True, exist_ok=True)
    poster.parent.mkdir(parents=True, exist_ok=True)
    command += [
        "-filter_complex", ";".join(filters), "-map", "[wall]", "-an",
        "-c:v", "libx264", "-threads", "4", "-preset", output["encoder_preset"],
        "-tune", output["encoder_tune"], "-crf", str(output["crf"]),
        "-pix_fmt", output["pixel_format"], "-r", str(output["fps"]),
        "-frames:v", str(output["frames"]), "-movflags", "+faststart", str(video)
    ]
    subprocess.run(command, check=True)
    subprocess.run([
        "ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-threads", "1", "-i", str(video),
        "-frames:v", "1", "-q:v", "2", "-threads", "1", "-update", "1", str(poster)
    ], check=True)
    result = probe(video)
    stream = result["streams"][0]
    if len(result["streams"]) != 1 or stream["codec_type"] != "video":
        raise ValueError("The output must have one video stream and no audio")
    if int(stream["nb_frames"]) != output["frames"]:
        raise ValueError("Output frame count differs from the manifest")
    print(json.dumps({
        "video": output["video"], "bytes": video.stat().st_size,
        "duration_s": float(result["format"]["duration"]), "frames": int(stream["nb_frames"]),
        "width": stream["width"], "height": stream["height"], "fps": stream["avg_frame_rate"],
        "poster": output["poster"], "poster_bytes": poster.stat().st_size
    }, indent=2))


if __name__ == "__main__":
    main()
