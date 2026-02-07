# wAIve Alert - AI Powered Early Warning System

wAIve Alert is a real-time dashboard for monitoring environmental risks in Naples, Italy, using AI-driven insights from Copernicus, Tomorrow.io, and OpenSky.

## Setup Configuration

Create a `.env` file in the root directory with the following keys:

```env
GEMINI_API_KEY=your_gemini_api_key
TOMORROW_IO_API_KEY=your_tomorrow_io_api_key
CDSAPI_URL=https://cds.climate.copernicus.eu/api
CDSAPI_KEY=your_copernicus_cds_key
```

## Running the Application

### 1. Backend (Python/FastAPI)

Ensure you have a virtual environment set up and dependencies installed:

```bash
python -m venv venv
source venv/bin/activate  # On Windows use `venv\Scripts\activate`
pip install -r backend/requirements.txt  # If requirements.txt exists, or install manually
# Required: fastapi uvicorn requests cdsapi google-generativeai python-dotenv
```

Start the backend server:
```bash
./venv/bin/python -m uvicorn backend.main:app --host 0.0.0.0 --port 8000
```

### 2. Frontend (React/Vite)

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

The dashboard will be available at [http://localhost:5173/](http://localhost:5173/).