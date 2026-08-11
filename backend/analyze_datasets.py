import pandas as pd

def analyze_dataset(path, name):
    print(f"\n=== {name} ===")
    try:
        df = pd.read_csv(path)
        print("Columns:", list(df.columns))
        print("Categorical Uniques:")
        for col in df.select_dtypes(include=['object', 'category']).columns:
            print(f"  {col}: {df[col].unique()}")
        print("Shape:", df.shape)
    except Exception as e:
        print("Error:", e)

analyze_dataset(r"c:\Users\ASUS\OneDrive\Desktop\Disease Prediction\dataset\diabetes_prediction_dataset.csv", "Diabetes")
analyze_dataset(r"c:\Users\ASUS\OneDrive\Desktop\Disease Prediction\dataset\breast-cancer.csv", "Cancer")
analyze_dataset(r"c:\Users\ASUS\OneDrive\Desktop\Disease Prediction\dataset\heart.csv", "Heart")
