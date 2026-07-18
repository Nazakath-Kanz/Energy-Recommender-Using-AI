import pandas as pd
import numpy as np

RAW_PATH = "data/household_power_consumption.txt"
CLEAN_PATH = "data/energy_clean.csv"

LAG_SOURCE_COLS = ["Global_active_power", "Global_reactive_power", "Voltage", "Global_intensity"]

def derive_labels(df):
    active_high = df["Global_active_power"].quantile(0.75)
    reactive_high = df["Global_reactive_power"].quantile(0.75)
    voltage_low = df["Voltage"].quantile(0.10)
    voltage_high = df["Voltage"].quantile(0.90)
    intensity_high = df["Global_intensity"].quantile(0.75)
    sub2_high = df["Sub_metering_2"].quantile(0.70)
    sub3_high = df["Sub_metering_3"].quantile(0.70)

    def make_label(row):
        if row["Global_active_power"] > active_high or row["Global_reactive_power"] > reactive_high:
            return "COST"
        if row["Voltage"] < voltage_low or row["Voltage"] > voltage_high or row["Global_intensity"] > intensity_high:
            return "SAFETY"
        if row["Sub_metering_2"] > sub2_high or row["Sub_metering_3"] > sub3_high:
            return "EFFICIENCY"
        return "EFFICIENCY"

    df["label"] = df.apply(make_label, axis=1)
    return df

def add_lag_features(df):
    """
    Adds lagged and rolling-average features based on PAST readings only.
    These are legitimate predictive signals (not leakage) because they reflect
    what was known BEFORE the moment the label was assigned.
    """
    df = df.sort_values("datetime").reset_index(drop=True)

    for col in LAG_SOURCE_COLS:
        df[f"{col}_lag1"] = df[col].shift(1)
        df[f"{col}_rolling_mean_10"] = df[col].shift(1).rolling(window=10).mean()

    lag_cols = [f"{c}_lag1" for c in LAG_SOURCE_COLS]
    df = df.dropna(subset=lag_cols).reset_index(drop=True)
    return df

def preprocess_energy_data(input_path=RAW_PATH, output_path=CLEAN_PATH):
    df = pd.read_csv(
        input_path,
        sep=";",
        low_memory=False,
    )
    # Manually combine Date and Time into datetime column
    df["datetime"] = pd.to_datetime(df["Date"] + " " + df["Time"], dayfirst=True, errors="coerce")

    df = df.dropna(subset=["datetime"])
    numeric_cols = [
        "Global_active_power",
        "Global_reactive_power",
        "Voltage",
        "Global_intensity",
        "Sub_metering_1",
        "Sub_metering_2",
        "Sub_metering_3",
    ]

    df[numeric_cols] = df[numeric_cols].apply(pd.to_numeric, errors="coerce")
    df = df.dropna(how="all", subset=numeric_cols)
    df[numeric_cols] = df[numeric_cols].fillna(df[numeric_cols].median())

    df["sub_total"] = df["Sub_metering_1"] + df["Sub_metering_2"] + df["Sub_metering_3"]
    df["reactive_ratio"] = df["Global_reactive_power"] / (df["Global_active_power"] + 1e-6)
    df["voltage_deviation"] = df["Voltage"] - df["Voltage"].median()
    df["hour"] = df["datetime"].dt.hour
    df["weekday"] = df["datetime"].dt.weekday
    df["is_weekend"] = (df["weekday"] >= 5).astype(int)
    df["hour_sin"] = np.sin(2 * np.pi * df["hour"] / 24)
    df["hour_cos"] = np.cos(2 * np.pi * df["hour"] / 24)
    df["weekday_sin"] = np.sin(2 * np.pi * df["weekday"] / 7)
    df["weekday_cos"] = np.cos(2 * np.pi * df["weekday"] / 7)
    df["user_id"] = df.index.astype(str)

    df = derive_labels(df)
    df = add_lag_features(df)

    df.to_csv(output_path, sep=";", index=False)
    print(f"✅ Preprocessing done: cleaned dataset saved to {output_path}")
    return df

if __name__ == "__main__":
    preprocess_energy_data()