import logging
from app.preprocessing import preprocess_energy_data
from app.recommender import train_energy_model

# Configure logging to write both to console and to logs/activity.log
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)s %(message)s",
    handlers=[
        logging.FileHandler("logs/activity.log", mode="a"),
        logging.StreamHandler()
    ]
)

def main():
    df = preprocess_energy_data()
    train_energy_model(df)
    logging.info("✅ Energy recommender initialized and ready.")

if __name__ == "__main__":
    main()
