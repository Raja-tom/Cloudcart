from flask import Blueprint, jsonify

products_bp = Blueprint("products", __name__)

products = [
    {
        "id": 1,
        "name": "Wireless Headphones",
        "price": 1499
    },
    {
        "id": 2,
        "name": "Smart Watch",
        "price": 2499
    },
    {
        "id": 3,
        "name": "Bluetooth Speaker",
        "price": 999
    }
]


@products_bp.route("/products", methods=["GET"])
def get_products():
    return jsonify(products)