from flask import Blueprint, jsonify

reports_bp = Blueprint("reports", __name__)

@reports_bp.route("/", methods=["GET"])
def reports():

    return jsonify({

        "average_rating":4.4,

        "total_feedback":120

    })