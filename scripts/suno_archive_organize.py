#!/usr/bin/env python3
"""Organize a staged Suno capture into a release-planning archive.

The input directory contains one subdirectory per Suno clip, with one raw
JSON metadata file and one MP3. The script preserves the raw provider object
inside each normalized metadata.json and never invents missing fields.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import re
import shutil
import unicodedata
from collections import defaultdict
from datetime import datetime, timezone
from pathlib import Path
from typing import Any


ALBUM_ORDER = {
    "after-the-last-silence": 1,
    "behind-glass-dream-pop": 2,
    "mandarin-night-rnb": 3,
    "warm-rooms-rnb": 4,
    "two-chairs-intimate-folk": 5,
    "night-motion-grooves": 6,
    "open-air-instrumentals": 7,
    "quiet-rooms-piano-ambient": 8,
    "western-fantasy": 9,
    "unsorted-review": 99,
}


def json_dump(path: Path, value: Any) -> None:
    path.write_text(
        json.dumps(value, ensure_ascii=False, indent=2, sort_keys=False) + "\n",
        encoding="utf-8",
    )


def slug(value: str, fallback: str = "untitled") -> str:
    normalized = unicodedata.normalize("NFKC", str(value or "")).strip()
    normalized = re.sub(r"[^\w\s-]", "", normalized, flags=re.UNICODE)
    normalized = re.sub(r"[\s_]+", "-", normalized).strip("-").lower()
    return (normalized[:120] or fallback).strip("-")


def safe_filename(value: str, fallback: str = "untitled") -> str:
    value = re.sub(r"[\\/:*?\"<>|\x00-\x1f]", "_", str(value or ""))
    value = re.sub(r"\s+", " ", value).strip()
    return value[:160] or fallback


def canonical_title(title: str) -> str:
    title = unicodedata.normalize("NFKC", str(title or "Untitled")).strip()
    known_prefixes = (
        "After the Last Silence",
        "Behind Glass",
        "同城时差",
        "只买一人份",
        "Side Street",
        "Late Glow",
        "Cut the Line",
    )
    for prefix in known_prefixes:
        if title == prefix or title.startswith(prefix + " ") or title.startswith(prefix + " —"):
            return prefix
    title = re.sub(r"\s+\d+\s*BPM$", "", title, flags=re.IGNORECASE)
    title = re.sub(r"\s+(?:[A-Z]\d+(?:-\d+)?|[A-Z]-[A-Z]|\d+)$", "", title)
    return title.strip(" -—") or "Untitled"


def album_for(clip: dict[str, Any]) -> tuple[str, str, list[str]]:
    title = str(clip.get("title") or "").lower()
    tags = str((clip.get("metadata") or {}).get("tags") or "").lower()
    text = f"{title} {tags}"

    if "after the last silence" in title or "neoclassical" in text or "solo-piano elegy" in text:
        return (
            "after-the-last-silence",
            "After the Last Silence",
            ["shared title family or neoclassical piano/string style"],
        )
    if (
        "behind glass" in title
        or "far heartbeat" in title
        or "voice as weather" in title
        or "dream pop" in text
    ):
        return (
            "behind-glass-dream-pop",
            "Behind Glass: Dream Pop After Dark",
            ["dream-pop / hazy vocal style or shared Behind Glass title family"],
        )
    if "同城时差" in title or "只买一人份" in title or "mandarin" in text:
        return (
            "mandarin-night-rnb",
            "同城时差：Mandarin Night R&B",
            ["Mandarin nocturnal ballad or intimate Mandarin R&B"],
        )
    if "western fantasy" in text or "celtic folk" in text:
        return (
            "western-fantasy",
            "The Long Way Home: Western Fantasy",
            ["Celtic / Western fantasy instrumentation and narrative brief"],
        )
    if (
        "indie folk" in text
        or "fingerpicked folk" in text
        or "kitchen" in title
        or "two chairs" in title
        or "the other chair" in title
        or "folk singer" in text
    ):
        return (
            "two-chairs-intimate-folk",
            "Two Chairs and Kitchen Light",
            ["close-miked indie-folk / kitchen / two-chair acoustic style"],
        )
    if (
        "nu-disco" in text
        or "nu-jazz" in text
        or "organic house" in text
        or "night disco" in text
        or "city-pop night-drive" in text
        or "cool filtered night disco" in text
    ):
        return (
            "night-motion-grooves",
            "Night Motion: Disco, House and City Pop",
            ["groove-led disco, house, nu-jazz or night-drive style"],
        )
    if (
        "contemporary r&b" in text
        or "alt-r&b" in text
        or "organic soul" in text
        or "r&b" in text
        or "late glow" in title
        or "cut the line" in title
    ):
        return (
            "warm-rooms-rnb",
            "Warm Rooms: R&B Studies",
            ["contemporary/alternative R&B or organic-soul style"],
        )
    if (
        "city pop instrumental" in text
        or "scenic electronic" in text
        or "ambient electronic" in text
        or "electronic instrumental" in text
        or "acoustic instrumental" in text
        or "electronic lounge" in text
        or "night-drive instrumental" in text
    ):
        return (
            "open-air-instrumentals",
            "Open Air: Walking Light",
            ["instrumental outdoor-air, city-pop or scenic-electronic style"],
        )
    if (
        "piano" in text
        or "ambient" in text
        or "felt piano" in text
        or "quiet withdraw" in title
        or "pale hour" in title
    ):
        return (
            "quiet-rooms-piano-ambient",
            "Quiet Rooms: Piano and Ambient Studies",
            ["piano-led, ambient or low-density instrumental style"],
        )
    return (
        "unsorted-review",
        "Unsorted: Review Before Release",
        ["no strong automatic style-family match"],
    )


def sha256_and_size(path: Path) -> tuple[str, int]:
    digest = hashlib.sha256()
    size = 0
    with path.open("rb") as handle:
        for block in iter(lambda: handle.read(1024 * 1024), b""):
            digest.update(block)
            size += len(block)
    return digest.hexdigest(), size


def load_records(staging: Path) -> list[dict[str, Any]]:
    records: list[dict[str, Any]] = []
    for clip_dir in sorted(path for path in staging.iterdir() if path.is_dir()):
        json_files = sorted(clip_dir.glob("*.json"))
        mp3_files = sorted(clip_dir.glob("*.mp3"))
        if not json_files or not mp3_files:
            raise RuntimeError(f"incomplete staged clip: {clip_dir}")
        raw = json.loads(json_files[0].read_text(encoding="utf-8"))
        raw["_archive_source_json"] = str(json_files[0])
        raw["_archive_source_mp3"] = str(mp3_files[0])
        records.append(raw)
    return records


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--staging", type=Path, required=True)
    parser.add_argument("--archive", type=Path, required=True)
    args = parser.parse_args()

    staging = args.staging.resolve()
    archive = args.archive.resolve()
    liked_root = archive / "Liked"
    other_root = archive / "Other"
    liked_root.mkdir(parents=True, exist_ok=True)
    other_root.mkdir(parents=True, exist_ok=True)

    # The probe was created only to inspect the first OpenCLI result.
    probe = archive / "_probe"
    if probe.exists():
        shutil.rmtree(probe)

    records = load_records(staging)
    group_counts: defaultdict[tuple[str, str], int] = defaultdict(int)
    for clip in records:
        bucket = "Liked" if clip.get("is_liked") is True else "Other"
        group_title = canonical_title(str(clip.get("title") or "Untitled"))
        group_counts[(bucket, group_title)] += 1

    # Use creation time, then ID, so variant numbering and release proposals are stable.
    records.sort(key=lambda item: (str(item.get("created_at") or ""), str(item.get("id") or "")))
    group_variant_counts: defaultdict[tuple[str, str], int] = defaultdict(int)
    manifest_songs: list[dict[str, Any]] = []
    albums: dict[str, dict[str, Any]] = {}
    run_log: list[dict[str, Any]] = []

    for clip in records:
        clip_id = str(clip.get("id") or "")
        title = str(clip.get("title") or "Untitled")
        liked = clip.get("is_liked")
        bucket = "Liked" if liked is True else "Other"
        group_title = canonical_title(title)
        group_key = slug(group_title, f"song-{clip_id[:8]}")
        group_variant_key = (bucket, group_title)
        group_variant_counts[group_variant_key] += 1
        variant_number = group_variant_counts[group_variant_key]
        album_key, album_name, album_basis = album_for(clip)
        album_number = ALBUM_ORDER.get(album_key, 99)

        if bucket == "Liked":
            album_dir = liked_root / f"{album_number:02d}_{slug(album_key)}"
            group_dir = album_dir / group_key
            variant_dir = group_dir / f"v{variant_number:02d}_{slug(title, 'untitled')}_{clip_id[:8]}"
            album_path = album_dir.relative_to(archive).as_posix()
        else:
            album_dir = None
            group_dir = other_root / group_key
            variant_dir = group_dir / f"v{variant_number:02d}_{slug(title, 'untitled')}_{clip_id[:8]}"
            album_path = None

        variant_dir.mkdir(parents=True, exist_ok=True)
        source_mp3 = Path(str(clip.pop("_archive_source_mp3")))
        source_json = Path(str(clip.pop("_archive_source_json")))
        target_mp3 = variant_dir / "audio.mp3"
        shutil.copy2(source_mp3, target_mp3)
        digest, size = sha256_and_size(target_mp3)

        suno_metadata = clip.get("metadata") or {}
        controls = suno_metadata.get("control_sliders") or {}
        missing_fields: list[str] = []
        checks = {
            "is_liked": clip.get("is_liked"),
            "metadata.prompt": suno_metadata.get("prompt"),
            "metadata.tags": suno_metadata.get("tags"),
            "metadata.negative_tags": suno_metadata.get("negative_tags"),
            "metadata.control_sliders.weirdness_constraint": controls.get("weirdness_constraint"),
            "metadata.control_sliders.style_weight": controls.get("style_weight"),
            "major_model_version": clip.get("major_model_version"),
            "model_name": clip.get("model_name"),
        }
        for field, value in checks.items():
            if value is None:
                missing_fields.append(field)

        lyrics = suno_metadata.get("prompt")
        lyrics_state = "captured" if isinstance(lyrics, str) and lyrics else "empty-or-instrumental"
        raw_control_values = {
            "weirdness_constraint": controls.get("weirdness_constraint"),
            "style_weight": controls.get("style_weight"),
        }
        input_parameters = {
            "model": {
                "major_model_version": clip.get("major_model_version"),
                "model_name": clip.get("model_name"),
            },
            "lyrics_prompt": lyrics,
            "style_prompt": suno_metadata.get("tags"),
            "negative_style_prompt": suno_metadata.get("negative_tags"),
            "weirdness": {
                "raw_control_value": controls.get("weirdness_constraint"),
                "ui_percent_if_0_to_1_scale": (
                    controls.get("weirdness_constraint") * 100
                    if isinstance(controls.get("weirdness_constraint"), (int, float))
                    else None
                ),
                "source_field": "metadata.control_sliders.weirdness_constraint",
            },
            "style_influence": {
                "raw_control_value": controls.get("style_weight"),
                "ui_percent_if_0_to_1_scale": (
                    controls.get("style_weight") * 100
                    if isinstance(controls.get("style_weight"), (int, float))
                    else None
                ),
                "source_field": "metadata.control_sliders.style_weight",
            },
            "control_sliders_raw": raw_control_values,
            "make_instrumental": suno_metadata.get("make_instrumental"),
            "duration_seconds": suno_metadata.get("duration"),
            "type": suno_metadata.get("type"),
            "is_remix": suno_metadata.get("is_remix"),
            "all_provider_metadata": suno_metadata,
        }
        classification = {
            "bucket": bucket,
            "album_key": album_key if bucket == "Liked" else None,
            "album_name": album_name if bucket == "Liked" else None,
            "album_basis": album_basis if bucket == "Liked" else [],
            "song_group_key": group_key,
            "song_group_title": group_title,
            "variant_number": variant_number,
            "variant_count_for_group": group_counts[group_variant_key],
            "confidence": "high" if group_counts[group_variant_key] > 1 else "medium",
        }
        relative_audio = target_mp3.relative_to(archive).as_posix()
        normalized = {
            "schema_version": "suno-archive.v1",
            "source": {
                "provider": "Suno",
                "song_id": clip_id,
                "url": f"https://suno.com/song/{clip_id}",
                "captured_from": "attached Chrome detail page or OpenCLI persistent session",
                "raw_staged_json": source_json.name,
            },
            "classification": classification,
            "input_parameters": input_parameters,
            "lyrics": {"path": "lyrics.md", "state": lyrics_state},
            "audio": {
                "path": relative_audio,
                "format": "mp3",
                "bytes": size,
                "sha256": digest,
                "source_url": clip.get("audio_url"),
            },
            "missing_fields": missing_fields,
            "suno_raw": clip,
        }
        json_dump(variant_dir / "metadata.json", normalized)
        (variant_dir / "lyrics.md").write_text(
            str(lyrics) if isinstance(lyrics, str) else "",
            encoding="utf-8",
        )

        record = {
            "id": clip_id,
            "title": title,
            "created_at": clip.get("created_at"),
            "liked": liked,
            "bucket": bucket,
            "album": album_name if bucket == "Liked" else None,
            "album_path": album_path,
            "song_group": group_title,
            "song_group_key": group_key,
            "variant_number": variant_number,
            "variant_path": variant_dir.relative_to(archive).as_posix(),
            "audio_path": relative_audio,
            "sha256": digest,
            "bytes": size,
            "missing_fields": missing_fields,
            "style_prompt": suno_metadata.get("tags"),
            "weirdness_raw": controls.get("weirdness_constraint"),
            "style_influence_raw": controls.get("style_weight"),
        }
        manifest_songs.append(record)
        run_log.append(
            {
                "timestamp": datetime.now(timezone.utc).isoformat(),
                "id": clip_id,
                "title": title,
                "status": "organized",
                "bucket": bucket,
                "audio_path": relative_audio,
                "sha256": digest,
                "bytes": size,
                "missing_fields": missing_fields,
            }
        )

        if bucket == "Liked":
            album = albums.setdefault(
                album_key,
                {
                    "album_key": album_key,
                    "album_name": album_name,
                    "album_path": album_path,
                    "album_order": album_number,
                    "style_basis": album_basis,
                    "tracks": [],
                },
            )
            album["tracks"].append(record)

    manifest_songs.sort(key=lambda item: (item.get("created_at") or "", item["id"]))
    album_list = sorted(albums.values(), key=lambda item: (item["album_order"], item["album_key"]))
    for album in album_list:
        album["tracks"].sort(key=lambda item: (item.get("created_at") or "", item["id"]))
        album["track_count"] = len(album["tracks"])
        groups: defaultdict[str, list[dict[str, Any]]] = defaultdict(list)
        for track in album["tracks"]:
            groups[track["song_group_key"]].append(track)
        album["song_group_count"] = len(groups)
        album["song_groups"] = [
            {
                "song_group_key": key,
                "song_group": values[0]["song_group"],
                "variant_count": len(values),
                "variants": [
                    {"id": value["id"], "title": value["title"], "path": value["variant_path"]}
                    for value in values
                ],
            }
            for key, values in sorted(groups.items())
        ]

    capture_time = datetime.now(timezone.utc).isoformat()
    missing_summary = defaultdict(int)
    for song in manifest_songs:
        for field in song["missing_fields"]:
            missing_summary[field] += 1
    liked_count = sum(1 for song in manifest_songs if song["liked"] is True)
    other_count = sum(1 for song in manifest_songs if song["liked"] is not True)
    scope = {
        "page": "https://suno.com/create",
        "visible_stat_at_capture": f"Liked view: {liked_count} songs; Other view: {other_count} songs",
        "unique_song_ids": len(manifest_songs),
        "filters_at_capture": [
            "Liked view: liked, hideStems, hideClipsFromEditMode",
            "Other view: disliked, hideStems, hideClipsFromEditMode",
        ],
        "note": (
            f"Combined capture contains {liked_count} clips from the Liked view and "
            f"{other_count} clips from the non-Liked view; provider metadata was used "
            "for final bucket classification."
        ),
    }
    manifest = {
        "schema_version": "suno-archive.v1",
        "generated_at": capture_time,
        "scope": scope,
        "capture_strategy": {
            "enumeration": "Playwright attached to existing Chrome tab, including virtual scroll and pagination",
            "metadata": "OpenCLI where available, Playwright detail-page Next data fallback otherwise",
            "audio": "OpenCLI MP3 download where available, direct CDN MP3 URL from the verified detail object otherwise",
            "missing_field_policy": "null plus missing_fields; no inferred source values",
        },
        "summary": {
            "song_count": len(manifest_songs),
            "liked_count": liked_count,
            "other_count": other_count,
            "album_count": len(album_list),
            "missing_field_counts": dict(missing_summary),
        },
        "songs": manifest_songs,
    }
    album_plan = {
        "schema_version": "suno-album-plan.v1",
        "generated_at": capture_time,
        "method": {
            "type": "deterministic style-family clustering with title-family variant grouping",
            "variant_rule": "same canonical title family stays in one song group and one album; every clip remains a separate variant folder",
            "review_boundary": "album names and order are release-planning proposals, not publication approval",
        },
        "source_summary": manifest["scope"],
        "albums": album_list,
    }
    json_dump(archive / "manifest.json", manifest)
    json_dump(archive / "album-plan.json", album_plan)
    with (archive / "run-log.jsonl").open("w", encoding="utf-8") as handle:
        for entry in run_log:
            handle.write(json.dumps(entry, ensure_ascii=False) + "\n")

    md_lines = [
        "# Liked album release plan",
        "",
        f"Generated from {liked_count} Liked clips; {other_count} Other clips are kept outside the album plan.",
        "Album names and ordering are proposals for later listening/release review; no Suno publication was performed.",
        "",
    ]
    for album in album_list:
        md_lines.extend(
            [
                f"## {album['album_order']:02d}. {album['album_name']}",
                "",
                f"- Clips: {album['track_count']}  ",
                f"- Song groups: {album['song_group_count']}  ",
                f"- Basis: {'; '.join(album['style_basis'])}",
                "",
            ]
        )
        for group in album["song_groups"]:
            md_lines.append(f"- **{group['song_group']}** ({group['variant_count']} variant(s))")
            for variant in group["variants"]:
                md_lines.append(f"  - `{variant['title']}` — `{variant['id']}`")
        md_lines.append("")
    (archive / "album-plan.md").write_text("\n".join(md_lines), encoding="utf-8")

    other_count = manifest["summary"]["other_count"]
    (other_root / "README.md").write_text(
        "# Other\n\n"
        f"The captured scope contained {other_count} clips with `is_liked != true`. "
        "They are organized directly by canonical song name; variants stay inside the song folder.\n",
        encoding="utf-8",
    )
    (archive / "README.md").write_text(
        "# Suno archive\n\n"
        "This is a local capture of the current Suno list. `manifest.json` is the machine-readable index; "
        "`album-plan.md` is the human-readable release-planning proposal. Each song variant keeps its own "
        "`audio.mp3`, exact `lyrics.md` prompt text when present, and `metadata.json` containing normalized "
        "fields plus the raw Suno object.\n\n"
        "No generation, Like, Publish, upload, or delete action was performed on Suno.\n",
        encoding="utf-8",
    )

    print(json.dumps({
        "archive": str(archive),
        "songs": len(manifest_songs),
        "liked": manifest["summary"]["liked_count"],
        "other": manifest["summary"]["other_count"],
        "albums": len(album_list),
        "missing_fields": dict(missing_summary),
    }, ensure_ascii=False))


if __name__ == "__main__":
    main()
