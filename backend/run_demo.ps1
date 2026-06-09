# Step 1: Merge synthetic users and retrain model
python -m app.create_synthetic_profiles

# Step 2: Start API server in background
Start-Process powershell -ArgumentList 'python -m uvicorn app.api:app --reload'

# Step 3: Wait a few seconds for API to start
Start-Sleep -Seconds 5

# Step 4: Run combined evaluation (synthetic + real)
python -m app.evaluation both
