# ============================================================
# FILE: backend/routes/predict.py
#
# PIPELINE ORDER:
#   1. Validate file type (extension check)
#   2. Save uploaded file to disk
#   3. Run image validation (blurriness, brightness, plant check)
#   4. If invalid → return 422 with validation details
#   5. Run disease inference
#   6. If low confidence → return 200 with warning
#   7. If confident → return 200 with prediction
# ============================================================

import os
from uuid import uuid4

from flask import Blueprint, request, jsonify
from werkzeug.utils import secure_filename

from utils import allowed_file, get_error_response
from services.inference import get_classifier
from services.disease_tips import get_tip_for_disease
from services.image_validator import validate_image

predict_bp = Blueprint('predict', __name__)

UPLOAD_FOLDER = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    'uploads'
)


@predict_bp.route('/predict', methods=['POST'])
def predict_disease():
    # ── 1. Check file part exists in request ──
    if 'file' not in request.files:
        return get_error_response("No file part in the request", 400)

    file = request.files['file']

    # ── 2. Check a file was actually selected ──
    if file.filename == '':
        return get_error_response("No file selected for uploading", 400)

    # ── 3. Validate file extension ──
    if not (file and allowed_file(file.filename)):
        return get_error_response("Allowed image types are png, jpg, jpeg", 400)

    # ── 4. Save file with unique name ──
    unique_filename = f"{uuid4().hex}_{secure_filename(file.filename)}"
    os.makedirs(UPLOAD_FOLDER, exist_ok=True)
    file_path = os.path.join(UPLOAD_FOLDER, unique_filename)

    try:
        file.save(file_path)

        # ── 5. IMAGE VALIDATION (the new gate!) ──
        validation = validate_image(file_path)

        if not validation["valid"]:
            # Clean up the file
            if os.path.exists(file_path):
                os.remove(file_path)

            # Return 422 Unprocessable Entity with validation details
            return jsonify({
                "status": "invalid_image",
                "reason": validation["reason"],
                "checks": validation.get("checks", {})
            }), 422

        # ── 6. Run disease prediction ──
        classifier = get_classifier()
        prediction_result = classifier.predict(file_path)

        # Clean up the temp file after inference
        if os.path.exists(file_path):
            os.remove(file_path)

        # ── 7. Check confidence level ──
        if prediction_result.get("is_low_confidence"):
            return jsonify({
                "status": "low_confidence",
                "prediction": prediction_result["prediction"],
                "confidence": prediction_result["confidence"],
                "message": prediction_result["confidence_warning"],
                "tip": get_tip_for_disease(prediction_result["prediction"])
            }), 200

        # ── 8. Return successful high-confidence prediction ──
        return jsonify({
            "status": "success",
            "prediction": prediction_result["prediction"],
            "confidence": prediction_result["confidence"],
            "tip": get_tip_for_disease(prediction_result["prediction"])
        }), 200

    except Exception as e:
        if os.path.exists(file_path):
            os.remove(file_path)
        print(f"Error during prediction: {str(e)}")
        return get_error_response(f"Prediction failed: {str(e)}", 500)
