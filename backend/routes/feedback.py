from flask import Blueprint, request, jsonify
from database.mongodb import db
from services.sentiment import analyze_sentiment

feedback_bp = Blueprint("feedback", __name__)

feedback_collection = db["feedback"]
alerts_collection = db["alerts"]


@feedback_bp.route("/submit", methods=["POST"])
def submit_feedback():

    data = request.json

    # AI Analysis
    ai = analyze_sentiment(data["comment"])

    # Add AI analysis to feedback
    data["sentiment"] = ai["sentiment"]
    data["severity"] = ai["severity"]
    data["category"] = ai["category"]
    data["summary"] = ai["summary"]

    # Save feedback
    feedback_collection.insert_one(data)

    # Create alert only for negative feedback
    if ai["sentiment"].lower() == "negative":

        alert = {
            "title": "Food Quality Alert",
            "summary": ai["summary"],
            "priority": ai["severity"],
            "meal": data["meal"],
            "student": data["student"]
        }

        alerts_collection.insert_one(alert)

    return jsonify({
        "success": True,
        "message": "Feedback submitted successfully!",
        "analysis": ai
    })


@feedback_bp.route("/", methods=["GET"])
def get_feedback():

    feedbacks = list(
        feedback_collection.find({}, {"_id": 0})
    )

    return jsonify(feedbacks)