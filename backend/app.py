# app.py
from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np
import pandas as pd
import os

MODEL_PATH = "model.joblib"

app = Flask(__name__)
CORS(app)

# Load model
if os.path.exists(MODEL_PATH):
    model = joblib.load(MODEL_PATH)
else:
    model = None


@app.route('/status')
def status():
    return jsonify({'model_loaded': model is not None})


@app.route('/predict', methods=['POST'])
def predict():
    """Expect JSON:
    {
      "day_of_year": int,
      "prev_temp": float,
      "prev_humidity": float,
      "prev_pressure": float
    }
    """

    if model is None:
        return jsonify({'error': 'Model not trained. Run train_model.py first.'}), 400

    data = request.get_json()

    try:
        row = [
            int(data['day_of_year']),
            float(data['prev_temp']),
            float(data['prev_humidity']),
            float(data['prev_pressure'])
        ]
    except Exception as e:
        return jsonify({'error': 'Invalid input payload', 'details': str(e)}), 400

    X = np.array(row).reshape(1, -1)
    pred = model.predict(X)[0]

    return jsonify({'predicted_temp': float(pred)})


app.run(host='0.0.0.0', port=5000,debug=True)