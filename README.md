# Energy Recommender Using AI

An AI-powered system that analyzes household energy usage and provides personalized recommendations to improve **efficiency, safety, and cost savings**.

## Tech Stack

- **Backend:** Python, FastAPI, Uvicorn, scikit-learn
- **Frontend:** React, Tailwind CSS
- **Data:** UCI Household Power Consumption dataset (2M+ records), synthetic edge-case profiles
- **Requirements:** Listed in `backend/requirements.txt`

## How to Run

### 1. Download the required data and model files

Due to GitHub's file size limits, the datasets and trained model are hosted externally on Google Drive:

- [household_power_consumption.txt](https://drive.google.com/file/d/1wW1qtAFvB1X-NqqBJhF-7mfJapHxnCSe/view?usp=sharing)
- [energy_with_labels.csv](https://drive.google.com/file/d/14_ryt1K0Ethx3ugu00KrxnvybsXFl63j/view?usp=sharing)
- [energy_clean.csv](https://drive.google.com/file/d/1U7NTrbDdbbS310zqWxxIrHnB8WzVOk5M/view?usp=sharing)
- [energy_recommender.pkl](https://drive.google.com/file/d/1PMmU8tlOJUEJN61y-_Jxcvn_GLJDX6XT/view?usp=sharing)

**Placement:**
- Place `.csv` and `.txt` files in `backend/data/`
- Place the `.pkl` model file in `backend/models/`

Alternatively, download the entire project as a single ZIP (backend, frontend, datasets, models, configs) here:
[Download Full Project](https://drive.google.com/file/d/1WPUYpjoeZDxSsrXWJmfgdobtiRc-ToPA/view?usp=sharing)

### 2. Start the backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
pip install -r requirements.txt
python -m uvicorn app.api:app --reload --host 127.0.0.1 --port 8000
```

Wait until the terminal shows `Application startup complete` before moving on.

### 3. Start the frontend

Open a **new terminal window** (keep the backend terminal running), then:

```bash
cd frontend
npm install
npm start
```

This will automatically open the app in your browser at `http://localhost:3000`. The frontend communicates with the backend running on `http://127.0.0.1:8000`.

## Features

- Personalized energy usage recommendations (cost / safety / efficiency classification)
- FastAPI backend with REST endpoints
- Interactive React + Tailwind CSS frontend
- Lag-feature-based ML pipeline (avoids target leakage from same-moment readings)

## Future Work

- Real-time energy monitoring
- Integration with IoT smart meters
- Enhanced visualization dashboards

## Project Structure

```
energy-recommender/
├── backend/
│   ├── app/            # FastAPI app, preprocessing, model training/eval
│   ├── data/            # (download separately — see above)
│   ├── models/           # (download separately — see above)
│   └── requirements.txt
└── frontend/
    ├── src/
    └── package.json
```