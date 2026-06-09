from fastapi import FastAPI
import pandas as pd
import logging
from fastapi.middleware.cors import CORSMiddleware
from app.recommender import train_energy_model

app = FastAPI()

# ✅ Allow frontend (localhost:3000) to call backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

model = None
feature_cols = None

logging.basicConfig(level=logging.INFO)

def clean_dataset(df):
    if "user_id" not in df.columns:
        df["user_id"] = df.index.astype(str)

    numeric_df = df.drop(columns=["Date", "Time", "datetime", "user_id"], errors="ignore")
    for col in numeric_df.columns:
        if col != "label":
            df[col] = pd.to_numeric(df[col], errors="coerce").fillna(0)

    df["user_id"] = df["user_id"].astype(str)
    return df

def derive_labels(df):
    if "label" not in df.columns or df["label"].isna().any():
        labels = []
        for _, row in df.iterrows():
            if float(row.get("Global_active_power", 0)) > 5 or float(row.get("Global_reactive_power", 0)) > 0.5:
                labels.append("COST")
            elif float(row.get("Voltage", 230)) < 220 or float(row.get("Voltage", 230)) > 250 or float(row.get("Global_intensity", 0)) > 20:
                labels.append("SAFETY")
            else:
                labels.append("EFFICIENCY")
        df["label"] = labels
    return df

def get_recommendation_text(label):
    recommendations = {
        "COST": "High energy costs detected. Consider reducing reactive power usage or optimizing appliance schedules.",
        "SAFETY": "Voltage anomalies detected. Check electrical connections and consider voltage stabilizers.",
        "EFFICIENCY": "High appliance usage detected. Optimize kitchen or AC usage for better efficiency."
    }
    return recommendations.get(label, "Usage is stable. No recommendations needed.")

@app.on_event("startup")
def startup_event():
    global model, feature_cols
    df = pd.read_csv("data/energy_with_labels.csv", sep=";", low_memory=False)

    # ✅ Debug line
    print("Columns in dataset:", df.columns.tolist())

    df = clean_dataset(df)
    df = derive_labels(df)

    feature_cols = [c for c in df.columns if c not in ["Date", "Time", "datetime", "user_id", "label"]]
    model = train_energy_model(df)
    logging.info(f"✅ Model initialized with {df.shape[0]} samples and {len(feature_cols)} features")
    logging.info("✅ Application startup complete")

@app.get("/health")
def health_check():
    return {"status": "ok", "message": "API is running"}

@app.get("/users")
def list_users(limit: int = 10):
    """Return a sample of valid user IDs from the dataset."""
    df = pd.read_csv("data/energy_with_labels.csv", sep=";", low_memory=False)
    df = clean_dataset(df)
    return {"user_ids": df["user_id"].unique().tolist()[:limit]}

@app.get("/recommend")
def recommend(user_id: str):
    global model, feature_cols
    df = pd.read_csv("data/energy_with_labels.csv", sep=";", low_memory=False)
    df = clean_dataset(df)
    df = derive_labels(df)

    row = df[df["user_id"] == str(user_id)]
    if row.empty:
        return {
            "user_id": user_id,
            "recommendations": [
                {"title": "Error", "description": f"User {user_id} not found in dataset"}
            ]
        }

    X = row[feature_cols].values
    prediction = model.predict(X)[0]
    recommendation = get_recommendation_text(prediction)

    return {
        "user_id": user_id,
        "recommendations": [
            {"title": f"Prediction: {prediction}", "description": recommendation}
        ]
    }
