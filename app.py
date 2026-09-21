from flask import Flask, request, jsonify
from flask_cors import CORS   # ✅ NEW
from utils.recommender import recommend_restaurants

app = Flask(__name__)
CORS(app)   # ✅ VERY IMPORTANT LINE

@app.route("/")
def home():
    return "Restaurant Recommendation API Running 🚀"

@app.route('/recommend', methods=['GET'])
def recommend():
    cuisine = request.args.get("cuisine")
    budget = request.args.get("budget")
    area = request.args.get("area")

    results = recommend_restaurants(cuisine, budget, area)

    return jsonify(results)

if __name__ == "__main__":
    app.run(debug=True)