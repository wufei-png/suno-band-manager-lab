#!/usr/bin/env python3
"""Check or refresh the project mirrors of the public Suno skills."""

from __future__ import annotations

import argparse
import json
import os
import shutil
import sys
from pathlib import Path


SKILLS = ("suno-music-explorer", "suno-create")
LEGACY = "autonomous-music-explorer"
IGNORED_NAMES = {".DS_Store", "__pycache__"}


def remove_exact(path: Path) -> None:
    if path.is_symlink() or path.is_file():
        path.unlink()
    elif path.is_dir():
        shutil.rmtree(path)


def public_skill(source_root: Path, name: str) -> Path:
    return source_root / "skills" / "creative" / name


def relative_files(root: Path) -> dict[Path, bytes]:
    if not root.is_dir():
        return {}
    return {
        path.relative_to(root): path.read_bytes()
        for path in sorted(root.rglob("*"))
        if path.is_file()
        and not any(part in IGNORED_NAMES for part in path.relative_to(root).parts)
        and path.suffix != ".pyc"
    }


def check(source_root: Path, project_root: Path) -> list[str]:
    issues: list[str] = []
    agents_root = project_root / ".agents" / "skills"
    cursor_root = project_root / ".cursor" / "skills"

    for name in SKILLS:
        source = public_skill(source_root, name)
        mirror = agents_root / name
        if not source.is_dir():
            issues.append(f"missing public source: {source}")
        elif relative_files(source) != relative_files(mirror):
            issues.append(f"mirror differs: {mirror}")

        link = cursor_root / name
        expected = Path("../../.agents/skills") / name
        if not link.is_symlink():
            issues.append(f"not a symlink: {link}")
        elif Path(os.readlink(link)) != expected:
            issues.append(f"wrong symlink target: {link} -> {os.readlink(link)}")
        elif not link.resolve().is_dir():
            issues.append(f"broken symlink: {link}")

    for root in (agents_root, cursor_root):
        legacy = root / LEGACY
        if legacy.exists() or legacy.is_symlink():
            issues.append(f"legacy skill remains: {legacy}")
    return issues


def sync(source_root: Path, project_root: Path) -> None:
    agents_root = project_root / ".agents" / "skills"
    cursor_root = project_root / ".cursor" / "skills"
    agents_root.mkdir(parents=True, exist_ok=True)
    cursor_root.mkdir(parents=True, exist_ok=True)

    for name in SKILLS:
        source = public_skill(source_root, name)
        if not source.is_dir():
            raise ValueError(f"missing public source: {source}")

    for root in (agents_root, cursor_root):
        remove_exact(root / LEGACY)

    for name in SKILLS:
        mirror = agents_root / name
        remove_exact(mirror)
        shutil.copytree(
            public_skill(source_root, name),
            mirror,
            ignore=shutil.ignore_patterns(".DS_Store", "__pycache__", "*.pyc"),
        )

        link = cursor_root / name
        remove_exact(link)
        link.symlink_to(Path("../../.agents/skills") / name, target_is_directory=True)


def parser() -> argparse.ArgumentParser:
    result = argparse.ArgumentParser(description=__doc__)
    result.add_argument(
        "--source",
        required=True,
        help="root of the canonical wufei-png/skills checkout",
    )
    result.add_argument(
        "--project-root",
        default=str(Path(__file__).resolve().parents[1]),
    )
    result.add_argument("--write", action="store_true", help="refresh mirrors")
    return result


def main() -> int:
    args = parser().parse_args()
    source_root = Path(args.source).expanduser().resolve()
    project_root = Path(args.project_root).expanduser().resolve()
    try:
        if args.write:
            sync(source_root, project_root)
        issues = check(source_root, project_root)
    except (OSError, ValueError) as error:
        print(json.dumps({"error": str(error)}), file=sys.stderr)
        return 2
    result = {
        "status": "ok" if not issues else "different",
        "source": str(source_root),
        "project": str(project_root),
        "issues": issues,
    }
    print(json.dumps(result, indent=2, sort_keys=True))
    return 0 if not issues else 1


if __name__ == "__main__":
    raise SystemExit(main())
