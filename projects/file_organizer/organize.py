"""Organize files into folders by extension. Defaults to safe preview mode."""
import argparse
import logging
from pathlib import Path
import shutil

CATEGORIES = {
    "Images": {".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg"},
    "Documents": {".pdf", ".doc", ".docx", ".txt", ".rtf", ".odt"},
    "Spreadsheets": {".csv", ".xls", ".xlsx", ".ods"},
    "Archives": {".zip", ".7z", ".rar", ".tar", ".gz"},
    "Audio": {".mp3", ".wav", ".flac", ".m4a"},
    "Video": {".mp4", ".mov", ".mkv", ".avi"},
    "Code": {".py", ".js", ".ts", ".html", ".css", ".json", ".sql"},
}

def category_for(path: Path) -> str:
    suffix = path.suffix.lower()
    for category, extensions in CATEGORIES.items():
        if suffix in extensions:
            return category
    return "Other"

def unique_destination(destination: Path) -> Path:
    if not destination.exists():
        return destination
    stem, suffix, parent = destination.stem, destination.suffix, destination.parent
    counter = 1
    while True:
        candidate = parent / f"{stem}_{counter}{suffix}"
        if not candidate.exists():
            return candidate
        counter += 1

def organize(folder: Path, apply: bool) -> int:
    if not folder.is_dir():
        raise NotADirectoryError(folder)
    log_path = folder / "organizer.log"
    logging.basicConfig(filename=log_path, level=logging.INFO,
                        format="%(asctime)s %(message)s")
    moved = 0
    for item in folder.iterdir():
        if not item.is_file() or item.name == log_path.name:
            continue
        target_folder = folder / category_for(item)
        target = unique_destination(target_folder / item.name)
        print(f"{'MOVE' if apply else 'PREVIEW'}: {item.name} -> {target_folder.name}/{target.name}")
        if apply:
            target_folder.mkdir(exist_ok=True)
            shutil.move(str(item), str(target))
            logging.info("Moved %s -> %s", item, target)
            moved += 1
    return moved

def main():
    parser = argparse.ArgumentParser(description="Sort files into folders by file type.")
    parser.add_argument("folder", type=Path, help="Folder to organize")
    parser.add_argument("--apply", action="store_true", help="Actually move files; default is preview only")
    args = parser.parse_args()
    count = organize(args.folder.expanduser().resolve(), args.apply)
    print(f"Done. Files moved: {count}" if args.apply else "Preview complete. Re-run with --apply to move files.")

if __name__ == "__main__":
    main()
