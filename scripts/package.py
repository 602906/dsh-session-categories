from pathlib import Path
import hashlib
import json
import zipfile


ROOT = Path(__file__).resolve().parents[1]
PACKAGE = json.loads((ROOT / "package.json").read_text(encoding="utf-8"))
NAME = PACKAGE["name"]
VERSION = PACKAGE["version"]
DIST = ROOT / "dist"
DIST.mkdir(exist_ok=True)
ARCHIVE = DIST / f"{NAME}-{VERSION}.zip"

FILES = [
    "安装教程.md",
    "README.md",
    "LICENSE",
    "package.json",
    "cordis.patch.yml",
    "index.js",
    "client.js",
    "icon.svg",
    "locale/en.json",
    "locale/zh.json",
]


def main() -> None:
    for relative in FILES:
        path = ROOT / relative
        if not path.is_file():
            raise SystemExit(f"missing file: {relative}")
        if path.stat().st_size == 0:
            raise SystemExit(f"empty file: {relative}")

    with zipfile.ZipFile(ARCHIVE, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=9) as archive:
        for relative in FILES:
            archive.write(ROOT / relative, f"session-categories/{relative}")

    with zipfile.ZipFile(ARCHIVE, "r") as archive:
        bad = archive.testzip()
        if bad is not None:
            raise SystemExit(f"corrupt zip entry: {bad}")
        for info in archive.infolist():
            if not info.filename.isascii() and info.flag_bits & 0x800 == 0:
                raise SystemExit(f"non-ASCII filename lacks UTF-8 flag: {info.filename}")

    digest = hashlib.sha256(ARCHIVE.read_bytes()).hexdigest()
    checksum = DIST / f"{ARCHIVE.name}.sha256"
    checksum.write_text(f"{digest}  {ARCHIVE.name}\n", encoding="utf-8")
    print(f"created: {ARCHIVE}")
    print(f"sha256:  {digest}")


if __name__ == "__main__":
    main()
