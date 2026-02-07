import requests
from typing import List, Dict

class OpenSkyAggregator:
    BASE_URL = "https://opensky-network.org/api"

    def __init__(self, username=None, password=None):
        self.auth = (username, password) if username and password else None

    def get_states_in_bbox(self, lamin, lomin, lamax, lomax) -> List[Dict]:
        """
        bbox for Naples: 40.7, 14.1, 41.0, 14.4
        """
        params = {
            'lamin': lamin,
            'lomin': lomin,
            'lamax': lamax,
            'lomax': lomax
        }
        try:
            response = requests.get(f"{self.BASE_URL}/states/all", params=params, auth=self.auth, timeout=10)
            response.raise_for_status()
            data = response.json()
            states = data.get('states', [])
            
            result = []
            if states:
                for s in states:
                    result.append({
                        'icao24': s[0],
                        'callsign': s[1].strip() if s[1] else "N/A",
                        'origin_country': s[2],
                        'longitude': s[5],
                        'latitude': s[6],
                        'altitude': s[7],
                        'velocity': s[9],
                        'true_track': s[10],
                    })
            return result
        except Exception as e:
            print(f"Error fetching OpenSky data: {e}")
            return []

if __name__ == "__main__":
    # Test for Naples area
    agg = OpenSkyAggregator()
    flights = agg.get_states_in_bbox(40.7, 14.1, 41.0, 14.4)
    print(f"Found {len(flights)} flights near Naples.")
    for f in flights[:5]:
        print(f)
