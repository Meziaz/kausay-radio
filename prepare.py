import json
import random
import subprocess
from pathlib import Path

BASE = Path(__file__).parent
OUT = BASE / "salida"
OUT.mkdir(exist_ok=True)

SOURCE_FOLDERS = [
    BASE / "FOLCLOR",
    BASE / "FOLKLORES" / "folclor del bueno",
    BASE / "FOLKLORES" / "folkradio",
]

AUDIO_EXTS = {".mp3", ".wav", ".wma", ".m4a", ".flac", ".aac", ".ogg"}

SEED = 42  # fijo para que el orden mezclado sea reproducible


def collect_files():
    files = []
    for folder in SOURCE_FOLDERS:
        for p in sorted(folder.rglob("*")):
            if p.is_file() and p.suffix.lower() in AUDIO_EXTS:
                files.append(p)
    return files


def clean_title(path: Path) -> str:
    name = path.stem
    name = name.replace("_", " ").strip()
    return name


def convert(src: Path, dst: Path):
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(src),
            "-vn", "-ar", "44100", "-b:a", "128k",
            str(dst),
        ],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True,
    )


def get_duration(path: Path) -> float:
    result = subprocess.run(
        [
            "ffprobe", "-v", "error", "-show_entries", "format=duration",
            "-of", "default=noprint_wrappers=1:nokey=1", str(path),
        ],
        capture_output=True, text=True, check=True,
    )
    return round(float(result.stdout.strip()), 2)


def main():
    files = collect_files()
    print(f"Encontrados {len(files)} archivos de audio")

    random.seed(SEED)
    random.shuffle(files)

    playlist = []
    for i, src in enumerate(files, start=1):
        num = f"{i:03d}"
        dst = OUT / f"{num}.mp3"
        title = clean_title(src)
        print(f"[{num}/{len(files)}] Convirtiendo: {title}")
        try:
            convert(src, dst)
            duration = get_duration(dst)
        except subprocess.CalledProcessError:
            print(f"  ERROR convirtiendo {src}, se omite")
            dst.unlink(missing_ok=True)
            continue

        playlist.append({
            "file": f"{num}.mp3",
            "title": title,
            "duration": duration,
        })

    with open(BASE / "playlist.json", "w", encoding="utf-8") as f:
        json.dump(playlist, f, ensure_ascii=False, indent=2)

    total_seconds = sum(t["duration"] for t in playlist)
    hours = total_seconds / 3600
    print(f"\nListo. {len(playlist)} canciones en playlist.json")
    print(f"Duracion total: {hours:.2f} horas")


if __name__ == "__main__":
    main()
