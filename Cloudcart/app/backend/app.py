from flask import Flask
from flask_cors import CORS

from config import Config
from routes.products import products_bp


def create_app():
    app = Flask(__name__)

    app.config.from_object(Config)

    CORS(app)

    app.register_blueprint(
        products_bp,
        url_prefix="/api"
    )

    @app.route("/")
    def home():
        return {
            "message": "Welcome to CloudCart API",
            "status": "running"
        }

    return app


app = create_app()


if __name__ == "__main__":
    app.run(
        host=Config.HOST,
        port=Config.PORT,
        debug=Config.DEBUG
    )