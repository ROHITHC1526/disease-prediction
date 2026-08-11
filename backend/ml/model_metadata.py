"""
Model Metadata — Verified from training notebooks and model/scaler inspection.
DO NOT modify these values unless the models are retrained.
"""

# ──────────────────────────────────────────────
# HEART  (RandomForestClassifier, 13 features, trained with StandardScaler)
# Dataset: dataset/heart.csv, target column: "target"
# Training: X = df.drop("target", axis=1); scaler.fit_transform(X_train)
# Heart dataset already uses numeric values (no LabelEncoding needed)
# ──────────────────────────────────────────────

HEART_FEATURES = [
    "age", "sex", "cp", "trestbps", "chol", "fbs",
    "restecg", "thalach", "exang", "oldpeak", "slope", "ca", "thal"
]

HEART_VALIDATION = {
    "age":      {"min": 1,   "max": 120,  "type": "numeric"},
    "sex":      {"allowed": [0, 1],        "type": "categorical"},
    "cp":       {"allowed": [0, 1, 2, 3],  "type": "categorical"},
    "trestbps": {"min": 50,  "max": 250,   "type": "numeric"},
    "chol":     {"min": 50,  "max": 700,   "type": "numeric"},
    "fbs":      {"allowed": [0, 1],        "type": "categorical"},
    "restecg":  {"allowed": [0, 1, 2],     "type": "categorical"},
    "thalach":  {"min": 50,  "max": 250,   "type": "numeric"},
    "exang":    {"allowed": [0, 1],        "type": "categorical"},
    "oldpeak":  {"min": 0.0, "max": 10.0,  "type": "numeric"},
    "slope":    {"allowed": [0, 1, 2],     "type": "categorical"},
    "ca":       {"allowed": [0, 1, 2, 3, 4], "type": "categorical"},
    "thal":     {"allowed": [0, 1, 2, 3],  "type": "categorical"},
}

HEART_META = {
    "target": "target",
    "positive_class": 1,
    "negative_class": 0,
    "positive_label": "Positive",
    "negative_label": "Negative",
    "disease_name": "Heart Disease",
    "uses_scaler": True,
}

# ──────────────────────────────────────────────
# DIABETES  (RandomForestClassifier, 8 features, trained with StandardScaler)
# Dataset: dataset/diabetes_prediction_dataset.csv, target: "diabetes"
# Training: LabelEncoder on gender, smoking_history BEFORE scaling
# ──────────────────────────────────────────────

DIABETES_FEATURES = [
    "gender", "age", "hypertension", "heart_disease",
    "smoking_history", "bmi", "HbA1c_level", "blood_glucose_level"
]

# Verified LabelEncoder mappings (alphabetical order)
DIABETES_GENDER_MAP = {"Female": 0, "Male": 1, "Other": 2}
DIABETES_SMOKING_MAP = {
    "No Info": 0, "current": 1, "ever": 2,
    "former": 3, "never": 4, "not current": 5
}

DIABETES_VALIDATION = {
    "gender":              {"allowed_str": ["Female", "Male", "Other"], "type": "categorical_str"},
    "age":                 {"min": 0.08, "max": 120,  "type": "numeric"},
    "hypertension":        {"allowed": [0, 1],        "type": "categorical"},
    "heart_disease":       {"allowed": [0, 1],        "type": "categorical"},
    "smoking_history":     {"allowed_str": ["No Info", "current", "ever", "former", "never", "not current"], "type": "categorical_str"},
    "bmi":                 {"min": 5.0,  "max": 100,  "type": "numeric"},
    "HbA1c_level":         {"min": 2.0,  "max": 15.0, "type": "numeric"},
    "blood_glucose_level": {"min": 50,   "max": 400,  "type": "numeric"},
}

DIABETES_META = {
    "target": "diabetes",
    "positive_class": 1,
    "negative_class": 0,
    "positive_label": "Positive",
    "negative_label": "Negative",
    "disease_name": "Diabetes",
    "uses_scaler": True,
}

# ──────────────────────────────────────────────
# BREAST CANCER  (RandomForestClassifier, 31 features incl. id, trained with StandardScaler)
# Dataset: dataset/breast-cancer.csv, target: "diagnosis"
# Training: LabelEncoder on diagnosis (B=0, M=1), id column was NOT dropped
# ──────────────────────────────────────────────

CANCER_FEATURES = [
    "id",
    "radius_mean", "texture_mean", "perimeter_mean", "area_mean",
    "smoothness_mean", "compactness_mean", "concavity_mean", "concave points_mean",
    "symmetry_mean", "fractal_dimension_mean",
    "radius_se", "texture_se", "perimeter_se", "area_se",
    "smoothness_se", "compactness_se", "concavity_se", "concave points_se",
    "symmetry_se", "fractal_dimension_se",
    "radius_worst", "texture_worst", "perimeter_worst", "area_worst",
    "smoothness_worst", "compactness_worst", "concavity_worst", "concave points_worst",
    "symmetry_worst", "fractal_dimension_worst"
]

# 30 features the user actually provides (id is injected by backend)
CANCER_USER_FEATURES = CANCER_FEATURES[1:]  # everything except 'id'

CANCER_VALIDATION = {
    "radius_mean":              {"min": 0, "max": 50,   "type": "numeric"},
    "texture_mean":             {"min": 0, "max": 60,   "type": "numeric"},
    "perimeter_mean":           {"min": 0, "max": 300,  "type": "numeric"},
    "area_mean":                {"min": 0, "max": 3000, "type": "numeric"},
    "smoothness_mean":          {"min": 0, "max": 0.5,  "type": "numeric"},
    "compactness_mean":         {"min": 0, "max": 1.0,  "type": "numeric"},
    "concavity_mean":           {"min": 0, "max": 1.0,  "type": "numeric"},
    "concave points_mean":      {"min": 0, "max": 0.5,  "type": "numeric"},
    "symmetry_mean":            {"min": 0, "max": 1.0,  "type": "numeric"},
    "fractal_dimension_mean":   {"min": 0, "max": 0.5,  "type": "numeric"},
    "radius_se":                {"min": 0, "max": 5,    "type": "numeric"},
    "texture_se":               {"min": 0, "max": 10,   "type": "numeric"},
    "perimeter_se":             {"min": 0, "max": 30,   "type": "numeric"},
    "area_se":                  {"min": 0, "max": 600,  "type": "numeric"},
    "smoothness_se":            {"min": 0, "max": 0.1,  "type": "numeric"},
    "compactness_se":           {"min": 0, "max": 0.5,  "type": "numeric"},
    "concavity_se":             {"min": 0, "max": 1.0,  "type": "numeric"},
    "concave points_se":        {"min": 0, "max": 0.2,  "type": "numeric"},
    "symmetry_se":              {"min": 0, "max": 0.2,  "type": "numeric"},
    "fractal_dimension_se":     {"min": 0, "max": 0.1,  "type": "numeric"},
    "radius_worst":             {"min": 0, "max": 50,   "type": "numeric"},
    "texture_worst":            {"min": 0, "max": 60,   "type": "numeric"},
    "perimeter_worst":          {"min": 0, "max": 300,  "type": "numeric"},
    "area_worst":               {"min": 0, "max": 5000, "type": "numeric"},
    "smoothness_worst":         {"min": 0, "max": 0.5,  "type": "numeric"},
    "compactness_worst":        {"min": 0, "max": 2.0,  "type": "numeric"},
    "concavity_worst":          {"min": 0, "max": 2.0,  "type": "numeric"},
    "concave points_worst":     {"min": 0, "max": 1.0,  "type": "numeric"},
    "symmetry_worst":           {"min": 0, "max": 1.0,  "type": "numeric"},
    "fractal_dimension_worst":  {"min": 0, "max": 0.5,  "type": "numeric"},
}

CANCER_META = {
    "target": "diagnosis",
    "positive_class": 1,   # M(alignant)
    "negative_class": 0,   # B(enign)
    "positive_label": "Malignant",
    "negative_label": "Benign",
    "disease_name": "Breast Cancer",
    "uses_scaler": True,
}

# ──────────────────────────────────────────────
# Display names for SHAP features
# ──────────────────────────────────────────────
FEATURE_DISPLAY_NAMES = {
    # Heart
    "age": "Age", "sex": "Sex", "cp": "Chest Pain Type",
    "trestbps": "Resting Blood Pressure", "chol": "Cholesterol",
    "fbs": "Fasting Blood Sugar", "restecg": "Resting ECG",
    "thalach": "Max Heart Rate", "exang": "Exercise Angina",
    "oldpeak": "ST Depression", "slope": "ST Slope",
    "ca": "Major Vessels", "thal": "Thalassemia",
    # Diabetes
    "gender": "Gender", "hypertension": "Hypertension",
    "heart_disease": "Heart Disease", "smoking_history": "Smoking History",
    "bmi": "BMI", "HbA1c_level": "HbA1c Level",
    "blood_glucose_level": "Blood Glucose",
    # Cancer (display the raw feature name prettified)
}
