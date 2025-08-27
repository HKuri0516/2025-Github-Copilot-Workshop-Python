import unittest
from app import app

class FlaskAppTestCase(unittest.TestCase):
    def setUp(self):
        app.config['TESTING'] = True
        self.client = app.test_client()

    def test_index_route(self):
        response = self.client.get('/')
        self.assertEqual(response.status_code, 200)
        html = response.data.decode('utf-8')
        self.assertIn('ポモドーロタイマー', html)
        self.assertIn('25:00', html)
        self.assertIn('開始', html)
        self.assertIn('リセット', html)

if __name__ == '__main__':
    unittest.main()
