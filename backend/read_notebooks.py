import json

def print_notebook_code(notebook_path):
    print(f"\n--- Code cells from {notebook_path} ---")
    try:
        with open(notebook_path, 'r', encoding='utf-8') as f:
            nb = json.load(f)
            for cell in nb.get('cells', []):
                if cell.get('cell_type') == 'code':
                    source = "".join(cell.get('source', []))
                    if source.strip():
                        print(source)
                        print("-" * 40)
    except Exception as e:
        print(f"Error reading {notebook_path}: {e}")

print_notebook_code(r"c:\Users\ASUS\OneDrive\Desktop\Disease Prediction\diabetes_prediction.ipynb")
print_notebook_code(r"c:\Users\ASUS\OneDrive\Desktop\Disease Prediction\Heart.ipynb")
