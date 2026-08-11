import os
import joblib
import numpy as np
import pandas as pd
import shap
from ml.model_metadata import (
    HEART_FEATURES, HEART_META,
    DIABETES_FEATURES, DIABETES_GENDER_MAP, DIABETES_SMOKING_MAP, DIABETES_META,
    CANCER_FEATURES, CANCER_META,
    FEATURE_DISPLAY_NAMES
)

MODELS_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "models")

models = {}
scalers = {}

def load_models():
    print("Loading ML models...")
    models['heart'] = joblib.load(os.path.join(MODELS_DIR, 'heart.pkl'))
    scalers['heart'] = joblib.load(os.path.join(MODELS_DIR, 'heart_scaler.pkl'))
    models['diabetes'] = joblib.load(os.path.join(MODELS_DIR, 'diabetes.pkl'))
    scalers['diabetes'] = joblib.load(os.path.join(MODELS_DIR, 'diabetes_scaler.pkl'))
    models['cancer'] = joblib.load(os.path.join(MODELS_DIR, 'cancer.pkl'))
    scalers['cancer'] = joblib.load(os.path.join(MODELS_DIR, 'cancer_scaler.pkl'))
    print("All ML models loaded successfully.")

def get_risk_level(probability: float) -> str:
    prob_pct = probability * 100
    if prob_pct < 30.0:
        return "Low"
    elif prob_pct < 60.0:
        return "Medium"
    elif prob_pct < 80.0:
        return "High"
    else:
        return "Very High"

def generate_shap_explanation(model, input_df, feature_names):
    explainer = shap.TreeExplainer(model)
    shap_values = explainer.shap_values(input_df)
    
    if isinstance(shap_values, list):
        sv = shap_values[1][0]
        base_value = explainer.expected_value[1]
    else:
        if len(shap_values.shape) == 3:
            sv = shap_values[0, :, 1]
            base_value = explainer.expected_value[1]
        else:
            sv = shap_values[0]
            base_value = explainer.expected_value
            
    importance_dict = {feature_names[i]: float(sv[i]) for i in range(len(feature_names))}
    sorted_features = sorted(importance_dict.items(), key=lambda item: abs(item[1]), reverse=True)
    
    top_features = []
    for k, v in sorted_features[:5]:
        friendly_name = FEATURE_DISPLAY_NAMES.get(k, k.replace('_', ' ').title())
        top_features.append({"name": friendly_name, "value": v, "raw_name": k})
        
    return {
        "base_value": float(base_value),
        "shap_values": importance_dict,
        "top_features": top_features
    }

def _predict_common(features: dict, feature_names: list, metadata: dict, scaler, model):
    input_list = []
    for f in feature_names:
        if f not in features:
            raise ValueError(f"Missing required feature: {f}")
        input_list.append(float(features[f]))

    input_df = pd.DataFrame([input_list], columns=feature_names)
    
    if metadata["uses_scaler"]:
        scaled_input = scaler.transform(input_df)
        scaled_df = pd.DataFrame(scaled_input, columns=feature_names)
    else:
        scaled_df = input_df
    
    prob = float(model.predict_proba(scaled_df)[0][metadata["positive_class"]])
    pred = int(model.predict(scaled_df)[0])
    
    shap_data = generate_shap_explanation(model, scaled_df, feature_names)
    
    negative_probability = 1.0 - prob
    
    prediction_label = metadata["positive_label"] if pred == metadata["positive_class"] else metadata["negative_label"]
    
    return {
        "prediction": prediction_label,
        "prediction_class": pred,
        "probability": prob,
        "negative_probability": negative_probability,
        "probability_percent": round(prob * 100, 2),
        "negative_probability_percent": round(negative_probability * 100, 2),
        "confidence": max(prob, negative_probability),
        "confidence_percent": round(max(prob, negative_probability) * 100, 2),
        "risk_level": get_risk_level(prob),
        "risk_score": round(prob * 100, 2),
        "shap": shap_data["top_features"]
    }

def predict_heart(features: dict):
    return _predict_common(features, HEART_FEATURES, HEART_META, scalers['heart'], models['heart'])

def predict_diabetes(features: dict):
    processed_features = features.copy()
    if 'gender' in processed_features and isinstance(processed_features['gender'], str):
        processed_features['gender'] = DIABETES_GENDER_MAP.get(processed_features['gender'], 0)
    if 'smoking_history' in processed_features and isinstance(processed_features['smoking_history'], str):
        processed_features['smoking_history'] = DIABETES_SMOKING_MAP.get(processed_features['smoking_history'], 0)
    return _predict_common(processed_features, DIABETES_FEATURES, DIABETES_META, scalers['diabetes'], models['diabetes'])

def predict_cancer(features: dict):
    processed_features = features.copy()
    processed_features['id'] = 999999
    return _predict_common(processed_features, CANCER_FEATURES, CANCER_META, scalers['cancer'], models['cancer'])

