from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/generate", methods=["POST"])
def generate():
    data = request.json

    subject = data["subject"]
    credits = int(data["credits"])
    confidence = int(data["confidence"])

    priority = credits * (6 - confidence)

    if priority >= 15:
        focus = "High Focus"
    else:
        focus = "Medium Focus"

    plan = f"""
    Focus Level: {focus}
    Study {subject} daily for {priority // 2} hours.
    Weak topics scheduled earlier.
    """

    return jsonify({"plan": plan})

if __name__ == "__main__":
    app.run(debug=True)
