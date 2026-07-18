import logging
import sys
import pandas as pd
from sklearn.metrics import precision_score, recall_score, f1_score
from sklearn.model_selection import StratifiedShuffleSplit
from app.recommender import train_energy_model

logging.basicConfig(level=logging.INFO)

def derive_labels(df):
    labels = []
    for _, row in df.iterrows():
        if row["Global_active_power"] > 5 or row["Global_reactive_power"] > 0.5:
            labels.append("COST")
        elif row["Voltage"] < 220 or row["Voltage"] > 250 or row["Global_intensity"] > 20:
            labels.append("SAFETY")
        else:
            labels.append("EFFICIENCY")
    df["label"] = labels
    return df

def prepare(df, feature_cols=None):
    LEAKY_COLS = [
        "user_id", "label", "Date", "Time", "datetime",
        "Global_active_power", "Global_reactive_power", "Voltage", "Global_intensity",
        "Sub_metering_2", "Sub_metering_3",
        "sub_total", "reactive_ratio", "voltage_deviation",
    ]
    if feature_cols is None:
        feature_cols = [
            col for col in df.columns
            if col not in LEAKY_COLS
        ]

    for col in feature_cols:
        if col not in df.columns:
            df[col] = 0

    df[feature_cols] = df[feature_cols].apply(pd.to_numeric, errors="coerce").fillna(0)
    return df, feature_cols

def evaluate(model, X, y_true, dataset_name="REAL"):
    y_pred = model.predict(X)
    prec = precision_score(y_true, y_pred, average="macro", zero_division=0)
    rec = recall_score(y_true, y_pred, average="macro", zero_division=0)
    f1 = f1_score(y_true, y_pred, average="macro", zero_division=0)
    print(f"{dataset_name} -> Precision={prec:.3f}, Recall={rec:.3f}, F1={f1:.3f}")
    return prec, rec, f1

def main():
    df_real = pd.read_csv("data/energy_clean.csv", sep=";")
    df_real = derive_labels(df_real)
    df_real, feature_cols = prepare(df_real)

    df_synth = pd.read_csv("data/synthetic.csv", sep=";")
    if "label" not in df_synth.columns:
        raise ValueError("Synthetic data must include label column")
    df_synth, _ = prepare(df_synth, feature_cols=feature_cols)

    sss = StratifiedShuffleSplit(n_splits=5, test_size=0.2, random_state=42)
    real_scores = []

    for train_idx, test_idx in sss.split(df_real, df_real["label"]):
        df_train = df_real.iloc[train_idx].reset_index(drop=True)
        df_test = df_real.iloc[test_idx].reset_index(drop=True)

        df_train_full = pd.concat([df_train, df_synth], ignore_index=True)
        model = train_energy_model(df_train_full)

        real_scores.append(
            evaluate(model, df_test[feature_cols].values, df_test["label"].values, dataset_name="REAL")
        )

    avg_prec = sum(score[0] for score in real_scores) / len(real_scores)
    avg_rec = sum(score[1] for score in real_scores) / len(real_scores)
    avg_f1 = sum(score[2] for score in real_scores) / len(real_scores)
    print(f"REAL average -> Precision={avg_prec:.3f}, Recall={avg_rec:.3f}, F1={avg_f1:.3f}")

    model_full = train_energy_model(pd.concat([df_real, df_synth], ignore_index=True))
    evaluate(model_full, df_synth[feature_cols].values, df_synth["label"].values, dataset_name="SYNTHETIC")

if __name__ == "__main__":
    main()
