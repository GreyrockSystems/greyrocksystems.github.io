# Smart File Organizer

## What it does
Sorts files into category folders based on extension. It previews changes by default, avoids overwriting same-name files, and logs applied moves.

## Run
```bash
python organize.py /path/to/test-folder
python organize.py /path/to/test-folder --apply
```

**Safety:** Test on a disposable folder or backup first. The script does not recurse into subfolders. Preview mode is the default; `--apply` performs file moves.

## Good demo
Create a test folder with sample PDFs, images, CSVs, and unknown file types. Run preview mode, then apply and show the resulting folders.
