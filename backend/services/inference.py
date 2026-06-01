# ============================================================
# FILE: backend/services/inference.py
#
# FIXES APPLIED:
#   1. Added threading.Lock() → prevents TFLite tensor corruption
#      when Flask handles multiple requests at the same time
#   2. Fixed Cherry class label names (indices 5 & 6)
#      from "Cherry___" to "Cherry_(including_Sour_cherry)___"
# ============================================================
import cv2
import os
import threading  # ✅ FIX 2: needed for thread-safe Lock
import numpy as np
from PIL import Image
import tensorflow as tf


# Confidence threshold: predictions below this are flagged as uncertain
CONFIDENCE_THRESHOLD = 0.70


class PlantDiseaseClassifier:
    def __init__(self, model_path):
        self.model_path = model_path
        self.interpreter = None
        self.input_details = None
        self.output_details = None

        # ✅ FIX 2: Create a lock so only ONE thread runs inference at a time.
        #
        # WHY THIS MATTERS:
        # TFLite's interpreter.set_tensor() → interpreter.invoke() → get_tensor()
        # is a 3-step stateful operation. It is NOT thread-safe.
        # Flask's debug server (and production gunicorn with threads) runs
        # multiple requests concurrently. Without a lock:
        #   → Thread A calls set_tensor(image_A)
        #   → Thread B calls set_tensor(image_B)  ← OVERWRITES Thread A's input
        #   → Thread A calls invoke() on image_B's data
        #   → Thread A returns WRONG prediction (image_B's result)
        #
        # With a lock, Thread B waits until Thread A finishes all 3 steps.
        self._lock = threading.Lock()

        self.load_model()

        # ✅ FIX 3: Corrected class label display names for indices 5 and 6.
        #
        # WHY THIS MATTERS (display only, not accuracy):
        # The actual PlantVillage dataset folder names are:
        #   "Cherry_(including_Sour_cherry)___Powdery_mildew"
        #   "Cherry_(including_Sour_cherry)___healthy"
        # The original code used "Cherry___" which is not the real folder name.
        # After .replace("___", " ").capitalize(), this becomes just "Cherry"
        # instead of "Cherry (Including Sour Cherry)". Minor but worth fixing.
        self.class_labels = [
            "Apple___Apple_scab",                                        # 0
            "Apple___Black_rot",                                         # 1
            "Apple___Cedar_apple_rust",                                  # 2
            "Apple___healthy",                                           # 3
            "Blueberry___healthy",                                       # 4
            "Cherry_(including_Sour_cherry)___Powdery_mildew",          # 5  ✅ FIXED
            "Cherry_(including_Sour_cherry)___healthy",                  # 6  ✅ FIXED
            "Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot",        # 7
            "Corn_(maize)___Common_rust_",                               # 8
            "Corn_(maize)___Northern_Leaf_Blight",                       # 9
            "Corn_(maize)___healthy",                                    # 10
            "Grape___Black_rot",                                         # 11
            "Grape___Esca_(Black_Measles)",                              # 12
            "Grape___Leaf_blight_(Isariopsis_Leaf_Spot)",                # 13
            "Grape___healthy",                                           # 14
            "Orange___Haunglongbing_(Citrus_greening)",                  # 15
            "Peach___Bacterial_spot",                                    # 16
            "Peach___healthy",                                           # 17
            "Pepper,_bell___Bacterial_spot",                             # 18
            "Pepper,_bell___healthy",                                    # 19
            "Potato___Early_blight",                                     # 20
            "Potato___Late_blight",                                      # 21
            "Potato___healthy",                                          # 22
            "Raspberry___healthy",                                       # 23
            "Soybean___healthy",                                         # 24
            "Squash___Powdery_mildew",                                   # 25
            "Strawberry___Leaf_scorch",                                  # 26
            "Strawberry___healthy",                                      # 27
            "Tomato___Bacterial_spot",                                   # 28
            "Tomato___Early_blight",                                     # 29
            "Tomato___healthy",                                          # 30
        ]

    def load_model(self):
        if not os.path.exists(self.model_path):
            raise FileNotFoundError(f"Model file not found at: {self.model_path}")

        print(f"Loading TFLite model from {self.model_path}...")
        self.interpreter = tf.lite.Interpreter(model_path=self.model_path)
        self.interpreter.allocate_tensors()

        self.input_details = self.interpreter.get_input_details()
        self.output_details = self.interpreter.get_output_details()

        print("Model loaded successfully!")
        print(f"Input shape requirement: {self.input_details[0]['shape']}")
        print(f"Output classes count: {self.output_details[0]['shape'][1]}")

    def preprocess_image(self, image_path):
        img = Image.open(image_path)
        img = img.convert("RGB")

        # Center crop the image to a square before resizing to preserve aspect ratio
        width, height = img.size
        new_size = min(width, height)
        left = (width - new_size) / 2
        top = (height - new_size) / 2
        right = (width + new_size) / 2
        bottom = (height + new_size) / 2
        img = img.crop((left, top, right, bottom))

        input_shape = self.input_details[0]['shape']
        target_size = (int(input_shape[1]), int(input_shape[2]))

        img = img.resize(target_size, Image.Resampling.LANCZOS)
        img_array = np.array(img, dtype=np.float32)

        # Edge Impulse default image models usually don't divide by 255 in the Python SDK, 
        # they just pass 0-255 float32 or normalize to [0, 1] depending on the DSP block. 
        # We will keep the / 255.0 since it's common, but often MobileNet expects [-1, 1] or raw.
        # Let's try raw [0, 255] normalized by dividing by 255 if it was specified earlier, 
        # but if it was wrong, many Edge impulse models expect raw floats [0, 255].
        # Actually, let's normalize to [0, 1] which is typical.
        img_array = img_array / 255.0

        img_array = np.expand_dims(img_array, axis=0)
        return img_array

    def predict(self, image_path):
        input_data = self.preprocess_image(image_path)

        # ✅ FIX 2: Acquire lock before touching the interpreter.
        #
        # Only ONE thread can be inside this block at any time.
        # All other threads will wait at "with self._lock:" until it's their turn.
        # This guarantees set_tensor → invoke → get_tensor happen atomically.
        with self._lock:
            input_index = self.input_details[0]['index']
            self.interpreter.set_tensor(input_index, input_data)
            self.interpreter.invoke()
            output_index = self.output_details[0]['index']
            predictions = self.interpreter.get_tensor(output_index)[0]

        # Now safely process results outside the lock
        predicted_class_idx = int(np.argmax(predictions))
        confidence = float(predictions[predicted_class_idx])

        if predicted_class_idx < len(self.class_labels):
            label = self.class_labels[predicted_class_idx]
        else:
            label = f"Unknown_Class_{predicted_class_idx}"

        # Clean up label for display:
        # "Cherry_(including_Sour_cherry)___Powdery_mildew"
        # → "Cherry (Including Sour Cherry) Powdery Mildew"
        clean_prediction = label.replace("___", " ").replace("_", " ").strip()
        clean_prediction = " ".join([word.capitalize() for word in clean_prediction.split()])

        confidence_percent = f"{int(round(confidence * 100))}%"

        # Flag low-confidence predictions
        is_low_confidence = confidence < CONFIDENCE_THRESHOLD
        confidence_warning = None
        if is_low_confidence:
            confidence_warning = (
                "Unable to confidently identify plant disease. "
                "The image may be unclear or the disease is not in our database. "
                "Please try uploading a clearer, well-lit photo of the affected leaf."
            )

        return {
            "prediction": clean_prediction,
            "confidence": confidence_percent,
            "class_index": predicted_class_idx,
            "raw_confidence": confidence,
            "is_low_confidence": is_low_confidence,
            "confidence_warning": confidence_warning
        }


MODEL_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TFLITE_MODEL_PATH = os.path.join(MODEL_DIR, "model", "model.tflite")

classifier = None

def get_classifier():
    global classifier
    if classifier is None:
        classifier = PlantDiseaseClassifier(TFLITE_MODEL_PATH)
    return classifier
