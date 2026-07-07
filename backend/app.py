from flask import Flask
from flask_cors import CORS

from routes.menu import menu_bp
from routes.feedback import feedback_bp
from routes.reports import reports_bp
from routes.auth import auth_bp
from routes.alerts import alerts_bp

app = Flask(__name__)

CORS(app)

app.register_blueprint(menu_bp, url_prefix="/api/menu")
app.register_blueprint(feedback_bp, url_prefix="/api/feedback")
app.register_blueprint(reports_bp, url_prefix="/api/reports")
app.register_blueprint(auth_bp, url_prefix="/api/auth")
app.register_blueprint(alerts_bp, url_prefix="/api/alerts")

@app.route("/")
def home():
    return {
        "message": "Smart Hostel Mess AI Backend Running"
    }

if __name__ == "__main__":
    app.run(debug=True)