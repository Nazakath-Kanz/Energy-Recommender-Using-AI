import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

class EnergyClassifier:
    def __init__(
        self,
        n_estimators=500,
        max_depth=None,
        random_state=42,
    ):
        self.pipeline = Pipeline([
            ("scaler", StandardScaler()),
            ("clf", RandomForestClassifier(
                n_estimators=n_estimators,
                max_depth=max_depth,
                random_state=random_state,
                class_weight="balanced",
                min_samples_leaf=2,
                max_features="sqrt",
                n_jobs=-1,
            )),
        ])

    def fit(self, X, y):
        if isinstance(X, pd.DataFrame):
            X = X.copy()
            X = X.apply(pd.to_numeric, errors="coerce").fillna(0).values
        self.pipeline.fit(X, y)

    def predict(self, X):
        if isinstance(X, pd.DataFrame):
            X = X.copy()
            X = X.apply(pd.to_numeric, errors="coerce").fillna(0).values
        return self.pipeline.predict(X)

def train_energy_model(df):
    LEAKY_COLS = [
        "Date", "Time", "datetime", "user_id", "label",
        "Global_active_power", "Global_reactive_power", "Voltage", "Global_intensity",
        "Sub_metering_2", "Sub_metering_3",
        "sub_total", "reactive_ratio", "voltage_deviation",
    ]
    X = df.drop(columns=LEAKY_COLS, errors="ignore")
    y = df["label"].astype(str).values
    model = EnergyClassifier()
    model.fit(X, y)
    return model
