import importlib.util
import json
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest

path=Path(__file__).resolve().parents[1]/'scripts/generate-monthly-post.py'
spec=importlib.util.spec_from_file_location('monthly_report',path)
assert spec and spec.loader
module=importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)

class PublicationDateTest(unittest.TestCase):
    def test_new_edition_and_refresh(self):
        with TemporaryDirectory() as tmp:
            out=Path(tmp)/'post.json'
            self.assertEqual(module.publication_date_for(out,'2026-12-02'),'2026-12-02')
            out.write_text(json.dumps({'date':'2026-12-02','updatedDate':'2026-12-06'}))
            self.assertEqual(module.publication_date_for(out,'2026-12-07'),'2026-12-02')
    def test_invalid_existing_date_does_not_freshen(self):
        with TemporaryDirectory() as tmp:
            out=Path(tmp)/'post.json'
            for content in ({},{'date':'2026-12-09'},{'date':'not-date'}):
                out.write_text(json.dumps(content))
                with self.assertRaises(ValueError):
                    module.publication_date_for(out,'2026-12-07')

if __name__=='__main__':
    unittest.main()
