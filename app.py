"""HeartCare AI — educational inference with the original CodeAlpha estimator."""
from functools import lru_cache
from pathlib import Path
import math
import joblib
import pandas as pd
from flask import Flask, jsonify, render_template, request

ROOT = Path(__file__).resolve().parent
app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = 16 * 1024
# Code values and ranges are from heart.csv; original notebook did not recode or normalize.
FIELDS = [
    ("age", "Age (years)", 29, 77, 1, 52, None),
    ("sex", "Sex code", 0, 1, 1, 1, [0, 1]),
    ("cp", "Chest pain type code", 0, 3, 1, 0, [0, 1, 2, 3]),
    ("trestbps", "Resting blood pressure", 94, 200, 1, 125, None),
    ("chol", "Cholesterol", 126, 564, 1, 212, None),
    ("fbs", "Fasting blood sugar code", 0, 1, 1, 0, [0, 1]),
    ("restecg", "Resting ECG code", 0, 2, 1, 1, [0, 1, 2]),
    ("thalach", "Maximum heart rate", 71, 202, 1, 168, None),
    ("exang", "Exercise-induced angina code", 0, 1, 1, 0, [0, 1]),
    ("oldpeak", "Oldpeak (ST depression)", 0, 6.2, 0.1, 1.0, None),
    ("slope", "ST slope code", 0, 2, 1, 2, [0, 1, 2]),
    ("ca", "CA code", 0, 4, 1, 2, [0, 1, 2, 3, 4]),
    ("thal", "Thal code", 0, 3, 1, 3, [0, 1, 2, 3]),
]
KEYS = [f[0] for f in FIELDS]

@lru_cache(maxsize=1)
def get_model():
    # Load only the trusted model tracked by this repository, never a user-uploaded pickle.
    model = joblib.load(ROOT / "heart_disease_model.pkl")
    if list(model.feature_names_in_) != KEYS or list(model.classes_) != [0, 1]:
        raise RuntimeError("Saved model schema does not match the app.")
    return model

def validate(payload):
    if not isinstance(payload, dict) or set(payload) != set(KEYS):
        raise ValueError("Provide all 13 dataset fields.")
    row = {}
    for name, title, low, high, step, default, choices in FIELDS:
        try:
            if isinstance(payload[name], bool):
                raise ValueError()
            value = float(payload[name])
        except (TypeError, ValueError):
            raise ValueError(f"{title} must be numeric.") from None
        if not math.isfinite(value) or not low <= value <= high:
            raise ValueError(f"{title} must be between {low} and {high} (training dataset range).")
        if step == 1 and not value.is_integer():
            raise ValueError(f"{title} must be a whole number.")
        if choices is not None and value not in choices:
            raise ValueError(f"{title} must use a dataset code.")
        row[name] = value
    return pd.DataFrame([row], columns=KEYS)

@app.errorhandler(413)
def too_large(_error):
    return jsonify(error="The uploaded request is too large."), 413

@app.get("/")
def index():
    return render_template("index.html", fields=FIELDS, name="HeartCare AI", theme="heart", symbol="♥", category="Machine learning / clinical dataset", heading="Explore heart disease classification", description="Inspect how your original logistic regression model classifies a record from the training dataset's feature space.", architecture="Logistic regression", dataset="Heart dataset · 13 features", notice="Educational research demo only. Use fictional or dataset example values, not personal medical records. The model is not clinically validated and cannot diagnose disease or estimate individual medical risk.", input_title="Dataset record", input_subtitle="Enter all 13 fields. Codes follow heart.csv, not a clinical coding standard.", result_title="Classification result", result_subtitle="Outputs from the original saved classifier.", empty_text="Use the sample record or enter dataset-compatible values, then run the model.", model_summary="The original notebook fits LogisticRegression directly to the 13 raw feature columns.", metrics=[("79.5%", "Reported accuracy"), ("0.877", "Reported ROC-AUC"), ("1,025", "Dataset rows")], model_note="Historical notebook metrics only. The CSV contains 723 duplicate rows, so the original row-level split may leak information across train and test. These results do not establish clinical accuracy.")

@app.post("/predict")
def predict():
    try:
        data = validate(request.get_json(silent=True))
        model = get_model()
        probabilities = model.predict_proba(data)[0]
        label = int(model.predict(data)[0])
        return jsonify(label=label, scores=[{"label": "Class 0", "value": float(probabilities[0])}, {"label": "Class 1", "value": float(probabilities[1])}], disclaimer="Experimental model output, not a diagnosis or calibrated medical risk.")
    except ValueError as exc:
        return jsonify(error=str(exc)), 400
    except Exception:
        app.logger.exception("Model inference failed")
        return jsonify(error="Model unavailable. Check the original model and installed dependencies."), 503

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=8001, debug=False)
