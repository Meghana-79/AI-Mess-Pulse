from flask import Blueprint, request, jsonify
from database.mongodb import db

menu_bp = Blueprint("menu", __name__)

menu_collection = db["menu"]


@menu_bp.route("/publish", methods=["POST"])
def publish_menu():

    data = request.json

    # Delete previous menu
    menu_collection.delete_many({})

    # Save today's menu
    menu_collection.insert_one(data)

    return jsonify({
        "success": True,
        "message": "Today's menu published successfully!"
    })


@menu_bp.route("/", methods=["GET"])
def get_menu():

    menu = menu_collection.find_one({}, {"_id": 0})

    if menu:
        return jsonify(menu)

    return jsonify({
        "success": False,
        "message": "No menu available"
    })