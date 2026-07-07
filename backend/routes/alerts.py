from flask import Blueprint, jsonify
from database.mongodb import db

alerts_bp = Blueprint("alerts", __name__)

alerts_collection = db["alerts"]


@alerts_bp.route("/", methods=["GET"])
def get_alerts():

    alerts = list(
        alerts_collection.find({}, {"_id": 0})
    )

    return jsonify(alerts)