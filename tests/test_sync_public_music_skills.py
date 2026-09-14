from __future__ import annotations

import importlib.util
import tempfile
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SCRIPT = ROOT / "scripts/sync_public_music_skills.py"
SPEC = importlib.util.spec_from_file_location("sync_public_music_skills", SCRIPT)
assert SPEC and SPEC.loader
syncer = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(syncer)


class SyncPublicMusicSkillsTest(unittest.TestCase):
    def make_source(self, root: Path) -> Path:
        source = root / "public"
        for name in syncer.SKILLS:
            skill = source / "skills" / "creative" / name
            (skill / "agents").mkdir(parents=True)
            (skill / "SKILL.md").write_text(name, encoding="utf-8")
            (skill / "agents/openai.yaml").write_text(
                f'display_name: "{name}"\n', encoding="utf-8"
            )
        return source

    def test_sync_copies_canonical_content_and_creates_links(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            source = self.make_source(root)
            project = root / "project"
            legacy_agents = project / ".agents/skills" / syncer.LEGACY
            legacy_cursor = project / ".cursor/skills" / syncer.LEGACY
            legacy_agents.mkdir(parents=True)
            legacy_cursor.mkdir(parents=True)

            syncer.sync(source, project)

            self.assertEqual([], syncer.check(source, project))
            for name in syncer.SKILLS:
                mirror = project / ".agents/skills" / name
                link = project / ".cursor/skills" / name
                self.assertEqual(
                    syncer.relative_files(source / "skills/creative" / name),
                    syncer.relative_files(mirror),
                )
                self.assertTrue(link.is_symlink())
                self.assertEqual(mirror.resolve(), link.resolve())
            self.assertFalse(legacy_agents.exists())
            self.assertFalse(legacy_cursor.exists())

    def test_check_reports_mirror_drift(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            source = self.make_source(root)
            project = root / "project"
            syncer.sync(source, project)
            mirror = project / ".agents/skills/suno-create/SKILL.md"
            mirror.write_text("drift", encoding="utf-8")

            issues = syncer.check(source, project)

            self.assertIn(f"mirror differs: {mirror.parent}", issues)

    def test_sync_ignores_local_cache_artifacts(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            source = self.make_source(root)
            script_dir = source / "skills/creative/suno-music-explorer/scripts"
            cache = script_dir / "__pycache__"
            cache.mkdir(parents=True)
            (cache / "ledger.pyc").write_bytes(b"cache")
            (script_dir / ".DS_Store").write_bytes(b"metadata")
            project = root / "project"

            syncer.sync(source, project)

            self.assertEqual([], syncer.check(source, project))
            mirror_scripts = (
                project / ".agents/skills/suno-music-explorer/scripts"
            )
            self.assertFalse((mirror_scripts / "__pycache__").exists())
            self.assertFalse((mirror_scripts / ".DS_Store").exists())


if __name__ == "__main__":
    unittest.main()
