Project Description

An AI-powered system that analyzes household energy usage and provides personalized recommendations to improve **efficiency, safety, and cost savings**.

Tech Stack

- **Backend:** Python, FastAPI, Uvicorn
- **Frontend:** React, Tailwind CSS
- **Data:** Preprocessed CSVs, Synthetic profiles
- **Requirements:** Listed in `requirements.txt`

How to Run:

1. Backend
Open a terminal in the project root and run:
 python -m uvicorn app.api:app --reload --host 127.0.0.1 --port 8000

 Wait until you see the applciation startup complete.

 2. Frontend
 Open a new terminal and run: npm start
 This will launch the project.


 ## 📂 Datasets & Model

Due to GitHub’s file size limits, the datasets and trained model are hosted externally.  
You can download them here:

- [household_power_consumption.txt](https://drive.google.com/file/d/1wW1qtAFvB1X-NqqBJhF-7mfJapHxnCSe/view?usp=sharing)
- [energy_with_labels.csv](https://drive.google.com/file/d/14_ryt1K0Ethx3ugu00KrxnvybsXFl63j/view?usp=sharing)
- [energy_recommender.pkl](https://drive.google.com/file/d/1PMmU8tlOJUEJN61y-_Jxcvn_GLJDX6XT/view?usp=sharing)
- [energy_clean.csv](https://drive.google.com/file/d/1U7NTrbDdbbS310zqWxxIrHnB8WzVOk5M/view?usp=sharing)

### 📌 Placement Instructions
- Place `.csv` and `.txt` files in: `backend/data/`
- Place `.pkl` model file in: `backend/models/`

These resources are required to run the recommender system locally.


## Features
- Personalized energy usage recommendations
- FastAPI backend with REST endpoints
- Interactive React + Tailwind CSS frontend
- External dataset integration via Google Drive


## Future Work
- Real-time energy monitoring
- Integration with IoT smart meters
- Enhanced visualization dashboards

<<<<<<< HEAD
=======
## 📦 Full Project Download

For convenience, the entire project (backend, frontend, datasets, models, and configs)  
is available as a single ZIP file on Google Drive:

[Download Full Project](https://drive.google.com/file/d/1WPUYpjoeZDxSsrXWJmfgdobtiRc-ToPA/view?usp=sharing)

👉 Use this if you want the ready-to-run setup without manually placing datasets and models.


>>>>>>> 126d4706b23cf1f480e20f45bc4bb6038d65cf61
