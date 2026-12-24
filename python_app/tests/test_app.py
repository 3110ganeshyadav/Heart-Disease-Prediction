import unittest
from app import app, FIELDS

class TestHeart(unittest.TestCase):
    def setUp(self):
        self.client=app.test_client()
        self.record={f[0]:f[5] for f in FIELDS}
    def test_page(self):
        self.assertEqual(self.client.get("/").status_code,200)
    def test_original_model(self):
        data=self.client.post("/predict",json=self.record)
        self.assertEqual(data.status_code,200,data.json)
        self.assertIn(data.json["label"],[0,1])
        self.assertAlmostEqual(sum(s["value"] for s in data.json["scores"]),1.0,places=5)
    def test_invalid_record(self):
        self.record["age"]=999
        self.assertEqual(self.client.post("/predict",json=self.record).status_code,400)
        self.assertEqual(self.client.post("/predict",json={}).status_code,400)
