
from flask import Flask, render_template, jsonify, request
import os
import json

app = Flask(__name__)

PROGRESS_PATH = os.path.join(os.path.dirname(__file__), 'data', 'progress.json')


@app.route('/')
def index():
	return render_template('index.html')

@app.route('/api/progress', methods=['GET', 'POST'])
def progress():
	if request.method == 'GET':
		if not os.path.exists(PROGRESS_PATH):
			return jsonify({"completed_count": 0, "total_focus_sec": 0})
		with open(PROGRESS_PATH, 'r', encoding='utf-8') as f:
			data = json.load(f)
		return jsonify(data)
	elif request.method == 'POST':
		data = request.get_json()
		# バリデーション簡易
		completed_count = int(data.get('completed_count', 0))
		total_focus_sec = int(data.get('total_focus_sec', 0))
		with open(PROGRESS_PATH, 'w', encoding='utf-8') as f:
			json.dump({
				"completed_count": completed_count,
				"total_focus_sec": total_focus_sec
			}, f, ensure_ascii=False)
		return jsonify({"status": "ok"})

if __name__ == '__main__':
	app.run(debug=True)
