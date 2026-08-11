import joblib
import os

models_dir = r"c:\Users\ASUS\OneDrive\Desktop\Disease Prediction\models"

def inspect(model_name):
    print(f"Inspecting {model_name}:")
    model_path = os.path.join(models_dir, model_name)
    try:
        model = joblib.load(model_path)
        print("Type:", type(model))
        if hasattr(model, 'feature_names_in_'):
            print("Features:", model.feature_names_in_)
        elif hasattr(model, 'n_features_in_'):
            print("Number of features:", model.n_features_in_)
        else:
            print("Could not find feature info directly.")
        print("-" * 30)
    except Exception as e:
        print("Error:", e)

inspect('heart.pkl')
inspect('diabetes.pkl')
inspect('cancer.pkl')
