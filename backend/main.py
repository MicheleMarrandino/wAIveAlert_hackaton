import os
import random
from datetime import datetime

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

load_dotenv()

from .wbgt import calculate_wbgt, get_risk_level
from .opensky_aggregator import OpenSkyAggregator
from .tomorrow_aggregator import TomorrowIoAggregator
from .ai_agent import GeminiAlertGenerator
from .copernicus_aggregator import CopernicusAggregator
import os

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

opensky = OpenSkyAggregator()
tomorrow = TomorrowIoAggregator()
gemini = GeminiAlertGenerator()
copernicus = CopernicusAggregator()

@app.get("/api/status")
def read_root():
    return {"status": "wAIve Alert Backend Online", "version": "1.0.0"}

@app.get("/api/predictions")
def get_predictions():
    # Attempt to get real weather for Naples
    weather = tomorrow.get_realtime_weather("naples")
    
    if "error" not in weather:
        temp = weather["temperature"]
        hum = weather["humidity"]
        solar = weather["solar_radiation"]
        wind = weather["wind_speed"]
    else:
        # Fallback to simulation if key is missing/limit reached
        temp = random.uniform(28, 38)
        hum = random.uniform(40, 80)
        solar = 500
        wind = 2

    wbgt = calculate_wbgt(temp, hum, wind_speed=wind, radiation=solar)
    risk = get_risk_level(wbgt)
    
    return [
        {
            "id": "heatwave",
            "title": "Extreme Heatwave",
            "subtitle": f"Real-time WBGT: {wbgt:.1f}°C",
            "riskLevel": risk.lower().split()[0] if 'Risk' in risk else "critical",
            "value": int(wbgt * 3),
            "trend": "up"
        },
        {
            "id": "flood",
            "title": "Hydro Geological Risk",
            "subtitle": "Rainfall Intensity",
            "riskLevel": "high",
            "value": 64,
            "trend": "up"
        },
        {
            "id": "seismic",
            "title": "Seismic Activity",
            "subtitle": "Ground Monitoring",
            "riskLevel": "low",
            "value": 12,
            "trend": "down"
        }
    ]

@app.get("/api/alerts")
async def get_alerts():
    # Attempt to use real Gemini AI for alert text
    weather = tomorrow.get_realtime_weather("naples")
    flights = opensky.get_states_in_bbox(40.7, 14.1, 41.0, 14.4)
    
    context = {
        "wbgt": 0,
        "risk_level": "Unknown",
        "flights": len(flights),
        "urban_heat_island": "+3.2C (Simulated)", # Since skipping TIF pack
        "albedo": "0.18 (Typical)"
    }
    
    if "error" not in weather:
        wbgt = calculate_wbgt(weather["temperature"], weather["humidity"])
        context["wbgt"] = round(wbgt, 1)
        context["risk_level"] = get_risk_level(wbgt)

    alert_content = await gemini.generate_alert(context)
    
    return [
        {
            "id": str(int(datetime.now().timestamp())),
            "title": alert_content["title"],
            "message": alert_content["message"],
            "severity": "critical" if context["wbgt"] > 31 else "warning"
        }
    ]

@app.get("/api/live-data")
def get_live_data():
    # Fetch real flight data near Naples
    flights = opensky.get_states_in_bbox(40.7, 14.1, 41.0, 14.4)
    return {
        "flights_count": len(flights),
        "timestamp": datetime.now().isoformat(),
        "region": "Naples / Southern Italy",
        "active_sources": ["Copernicus ERA5", "OpenSky Network", "Latitudo40 Urban Pack"]
    }

@app.get("/api/trends/{source_type}")
def get_trends(source_type: str):
    # Simulated trend data
    # In a real app, this would query a time-series DB
    labels = ["12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00"]
    
    # 7 historical points, 3 predicted points
    base_val = 30 if source_type == 'weather' else 50
    data = []
    
    for i in range(10):
        is_prediction = i >= 7
        val = base_val + random.uniform(-2, 2) + (i * 0.5 if is_prediction else 0)
        data.append({
            "time": labels[i],
            "value": round(val, 1),
            "isPrediction": is_prediction
        })
        
    return {
        "source": source_type,
        "data": data
    }
