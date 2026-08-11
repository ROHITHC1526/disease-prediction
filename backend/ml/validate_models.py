import joblib
import pandas as pd
import warnings
import sys
import os

warnings.filterwarnings("ignore")

def analyze_model(name, model_path, scaler_path, dataset_path, target_col):
    print(f"=============================\n{name} MODEL\n=============================")
    try:
        model = joblib.load(model_path)
        scaler = joblib.load(scaler_path)
        df = pd.read_csv(dataset_path)
        
        print("Model:")
        print(type(model).__name__)
        
        X = df.drop(target_col, axis=1)
        print("\nFeatures:")
        print(len(X.columns))
        
        print("\nFeature order:")
        print(list(X.columns))
        
        print("\nClasses:")
        print(model.classes_)
        
        print("\nHas predict_proba:")
        print(hasattr(model, "predict_proba"))
        
        print("\nScaler type:")
        print(type(scaler).__name__)
        print("\n")
    except Exception as e:
        print(f"Error analyzing {name}: {e}\n")

if __name__ == "__main__":
    analyze_model(
        "HEART", 
        "../../models/heart.pkl", 
        "../../models/heart_scaler.pkl", 
        "../../dataset/heart.csv", 
        "target"
    )
    analyze_model(
        "DIABETES", 
        "../../models/diabetes.pkl", 
        "../../models/diabetes_scaler.pkl", 
        "../../dataset/diabetes_prediction_dataset.csv", 
        "diabetes"
    )
    analyze_model(
        "BREAST CANCER", 
        "../../models/cancer.pkl", 
        "../../models/cancer_scaler.pkl", 
        "../../dataset/breast-cancer.csv", 
        "diagnosis"
    )
