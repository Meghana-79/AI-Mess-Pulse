from flask import Blueprint

from .auth import auth_bp
from .feedback import feedback_bp
from .menu import menu_bp
from .reports import reports_bp


def register_blueprints(app):
    app.register_blueprint(auth_bp)
    app.register_blueprint(feedback_bp)
    app.register_blueprint(menu_bp)
    app.register_blueprint(reports_bp)
