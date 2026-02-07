import cdsapi
import os

class CopernicusAggregator:
    def __init__(self):
        # Requires $HOME/.cdsapirc or CDSAPI_URL/CDSAPI_KEY env vars
        try:
            self.client = cdsapi.Client()
        except Exception as e:
            print(f"CDS API Client Init Warning: {e}. Ensure ~/.cdsapirc is configured.")
            self.client = None

    def fetch_utci_data(self, year, month, day, area=None):
        """
        area: [north, west, south, east] e.g. [45, 10, 35, 20] for Italy area
        """
        if not self.client:
            return {"error": "CDS API client not configured"}

        request = {
            'variable': 'universal_thermal_climate_index',
            'product_type': 'consolidated_dataset',
            'year': str(year),
            'month': f"{month:02d}",
            'day': f"{day:02d}",
            'time': [
                '00:00', '06:00', '12:00', '18:00'
            ],
            'format': 'grib'
        }
        
        if area:
            request['area'] = area

        try:
            # Note: This is a long running task on Copernicus servers
            # In a real app, this would be async/queued
            target = f"utci_{year}{month:02d}{day:02d}.grib"
            self.client.retrieve('derived-utci-historical', request, target)
            return {"status": "success", "file": target}
        except Exception as e:
            return {"error": str(e)}

if __name__ == "__main__":
    # Example usage (will fail without API key)
    agg = CopernicusAggregator()
    # agg.fetch_utci_data(2023, 7, 15, area=[41, 14, 40, 15])
