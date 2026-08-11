import pandas as pd
import joblib
import numpy as np

print("=== HEART DATASET ===")
df = pd.read_csv("dataset/heart.csv")
for col in df.columns:
    if df[col].nunique() < 15:
        print(f"  {col}: unique={sorted(df[col].unique().tolist())}")
    else:
        print(f"  {col}: min={df[col].min()}, max={df[col].max()}")

print("\n=== DIABETES DATASET ===")
df2 = pd.read_csv("dataset/diabetes_prediction_dataset.csv")
for col in df2.columns:
    if df2[col].dtype == 'object':
        print(f"  {col}: unique={sorted(df2[col].unique().tolist())}")
    elif df2[col].nunique() < 10:
        print(f"  {col}: unique={sorted(df2[col].unique().tolist())}")
    else:
        print(f"  {col}: min={df2[col].min()}, max={df2[col].max()}")

print("\n=== BREAST CANCER DATASET ===")
df3 = pd.read_csv("dataset/breast-cancer.csv")
print(f"  columns ({len(df3.columns)}): {list(df3.columns)}")
print(f"  diagnosis unique: {sorted(df3['diagnosis'].unique().tolist())}")
for col in df3.columns:
    if df3[col].dtype in ['int64','float64']:
        print(f"  {col}: min={df3[col].min()}, max={df3[col].max()}")

print("\n=== DIABETES LABEL ENCODER CHECK ===")
from sklearn.preprocessing import LabelEncoder
df2_clean = pd.read_csv("dataset/diabetes_prediction_dataset.csv")
df2_clean.drop_duplicates(inplace=True)
ge = LabelEncoder()
ge.fit(df2_clean["gender"])
print(f"  gender classes: {list(ge.classes_)}")
for i, c in enumerate(ge.classes_):
    print(f"    {c} -> {i}")

se = LabelEncoder()
se.fit(df2_clean["smoking_history"])
print(f"  smoking_history classes: {list(se.classes_)}")
for i, c in enumerate(se.classes_):
    print(f"    {c} -> {i}")

print("\n=== BREAST CANCER LABEL ENCODER CHECK ===")
df3_clean = pd.read_csv("dataset/breast-cancer.csv")
de = LabelEncoder()
de.fit(df3_clean["diagnosis"])
print(f"  diagnosis classes: {list(de.classes_)}")
for i, c in enumerate(de.classes_):
    print(f"    {c} -> {i}")

print("\n=== MODEL INSPECTION ===")
for name in ['heart', 'diabetes', 'cancer']:
    m = joblib.load(f"models/{name}.pkl")
    print(f"\n  {name} model: {type(m).__name__}")
    print(f"    classes_: {m.classes_}")
    print(f"    n_features_in_: {m.n_features_in_}")
    if hasattr(m, 'feature_names_in_'):
        print(f"    feature_names_in_: {list(m.feature_names_in_)}")
    else:
        print(f"    feature_names_in_: NOT STORED")

print("\n=== SCALER INSPECTION ===")
for name in ['heart', 'diabetes', 'cancer']:
    s = joblib.load(f"models/{name}_scaler.pkl")
    print(f"\n  {name} scaler: {type(s).__name__}")
    print(f"    n_features_in_: {s.n_features_in_}")
    if hasattr(s, 'feature_names_in_'):
        print(f"    feature_names_in_: {list(s.feature_names_in_)}")
