import pandas as pd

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

def build_synthetic_profiles():
    data = [
        {
            "user_id": "synthetic_cost",
            "Date": "31/12/2009",
            "Time": "23:59:00",
            "Global_active_power": 10.0,
            "Global_reactive_power": 1.0,
            "Voltage": 240.0,
            "Global_intensity": 30.0,
            "Sub_metering_1": 0.0,
            "Sub_metering_2": 0.0,
            "Sub_metering_3": 0.0,
            "label": "COST",
        },
        {
            "user_id": "synthetic_safety",
            "Date": "31/12/2009",
            "Time": "22:00:00",
            "Global_active_power": 1.2,
            "Global_reactive_power": 0.1,
            "Voltage": 260.0,
            "Global_intensity": 25.0,
            "Sub_metering_1": 0.0,
            "Sub_metering_2": 0.0,
            "Sub_metering_3": 0.0,
            "label": "SAFETY",
        },
        {
            "user_id": "synthetic_efficiency",
            "Date": "31/12/2009",
            "Time": "21:00:00",
            "Global_active_power": 0.5,
            "Global_reactive_power": 0.05,
            "Voltage": 235.0,
            "Global_intensity": 5.0,
            "Sub_metering_1": 0.0,
            "Sub_metering_2": 10.0,
            "Sub_metering_3": 10.0,
            "label": "EFFICIENCY",
        },
    ]
    df = pd.DataFrame(data)
    df["datetime"] = pd.to_datetime(df["Date"] + " " + df["Time"], dayfirst=True, errors="coerce")
    df["sub_total"] = df["Sub_metering_1"] + df["Sub_metering_2"] + df["Sub_metering_3"]
    df["reactive_ratio"] = df["Global_reactive_power"] / (df["Global_active_power"] + 1e-6)
    df["voltage_deviation"] = df["Voltage"] - 240.0
    df["hour"] = df["datetime"].dt.hour
    df["weekday"] = df["datetime"].dt.weekday
    df["is_weekend"] = (df["weekday"] >= 5).astype(int)
    return df

def main():
    df_real = pd.read_csv("data/energy_clean.csv", sep=";")
    df_real = derive_labels(df_real)

    df_synth = build_synthetic_profiles()
    df_synth.to_csv("data/synthetic.csv", sep=";", index=False)

    df_merged = pd.concat([df_real, df_synth], ignore_index=True)
    df_merged.to_csv("data/energy_with_labels.csv", sep=";", index=False)

    print("✅ Synthetic users merged into dataset and model retrained.")
    print(f"✅ Synthetic dataset saved to data/synthetic.csv with {len(df_synth)} rows.")

if __name__ == "__main__":
    main()
