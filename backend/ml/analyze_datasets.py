import pandas as pd

def analyze_dataset(file_path):
    print(f"\n--- Analyzing {file_path} ---")
    try:
        df = pd.read_csv(file_path)
        for col in df.columns:
            if df[col].dtype in ['int64', 'float64']:
                print(f"{col}: min={df[col].min()}, max={df[col].max()}")
            else:
                print(f"{col}: unique={df[col].unique()}")
    except Exception as e:
        print(f"Error reading {file_path}: {e}")

if __name__ == "__main__":
    analyze_dataset("../../dataset/heart.csv")
    analyze_dataset("../../dataset/diabetes_prediction_dataset.csv")
    analyze_dataset("../../dataset/breast-cancer.csv")
