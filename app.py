from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
import pickle

# -------------------------------
# App Init
# -------------------------------
app = Flask(__name__)
CORS(app)

# -------------------------------
# Load Models
# -------------------------------
crop_model = pickle.load(open("model.pkl", "rb"))
encoder = pickle.load(open("encoder.pkl", "rb"))
irrigation_model = pickle.load(open("irrigation_model.pkl", "rb"))

# -------------------------------
# Crop Prediction API
# -------------------------------
@app.route("/predict", methods=["POST"])
def predict_crop():
    try:
        data = request.json

        input_data = np.array([[ 
            float(data["N"]),
            float(data["P"]),
            float(data["K"]),
            float(data["temperature"]),
            float(data["humidity"]),
            float(data["ph"]),
            float(data["rainfall"])
        ]])

        encoded = crop_model.predict(input_data)[0]
        crop_name = encoder.inverse_transform([encoded])[0]

        return jsonify({
            "success": True,
            "crop": crop_name
        })

    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        })


# -------------------------------
# Irrigation Prediction API
# -------------------------------
@app.route("/predict-irrigation", methods=["POST"])
def predict_irrigation():
    try:
        data = request.json

        input_data = np.array([[ 
            float(data["crop"]),          # encoded crop
            float(data["soil_moisture"]),
            float(data["temperature"]),
            float(data["humidity"]),
            float(data["rainfall"])
        ]])

        result = irrigation_model.predict(input_data)[0]
        irrigation_status = "Required" if result == 1 else "Not Required"

        return jsonify({
            "success": True,
            "crop_name": data["crop_name"],
            "irrigation": irrigation_status
        })

    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        })


# -------------------------------
# Run Server
# -------------------------------
if __name__ == "__main__":
    app.run(debug=True)
