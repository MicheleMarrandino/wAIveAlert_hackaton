import requests
from typing import Dict, Any
import os

class TomorrowIoAggregator:
    BASE_URL = "https://api.tomorrow.io/v4/weather/realtime"

    def __init__(self, api_key: str = None):
        self.api_key = api_key or os.environ.get("TOMORROW_IO_API_KEY")

    def get_realtime_weather(self, location: str = "naples") -> Dict[str, Any]:
        if not self.api_key:
            return {"error": "Tomorrow.io API key not set"}
        
        params = {
            "location": location,
            "apikey": self.api_key
        }
        try:
            response = requests.get(self.BASE_URL, params=params)
            response.raise_for_status()
            data = response.json()
            # Extract relevant fields for WBGT
            values = data.get("data", {}).get("values", {})
            return {
                "temperature": values.get("temperature"),
                "humidity": values.get("humidity"),
                "wind_speed": values.get("windSpeed"),
                "solar_radiation": values.get("solarRadiation", 0),
                "timestamp": data.get("data", {}).get("time")
            }
        except Exception as e:
            print(f"Tomorrow.io API Error: {e}")
            return {"error": str(e)}
