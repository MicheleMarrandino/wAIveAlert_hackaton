import rasterio
from rasterio.plot import show
import os
from typing import Dict, Any

class UrbanIndicatorProcessor:
    def __init__(self, data_dir: str):
        self.data_dir = data_dir
        self.layers = {
            "suhi": "Surface_Urban_Heat_Island.tif",
            "albedo": "Albedo.tif",
            "hpr": "Heatwave_Potential_Risk.tif",
            "flood": "Flooding_Risk.tif"
        }

    def get_value_at_coord(self, layer_key: str, lat: float, lon: float) -> Any:
        """
        Extracts value from a GeoTIFF at a specific coordinate.
        """
        filename = self.layers.get(layer_key)
        if not filename:
            return None
        
        path = os.path.join(self.data_dir, filename)
        if not os.path.exists(path):
            # Try searching recursively if not found directly
            find_path = None
            for root, dirs, files in os.walk(self.data_dir):
                if filename in files:
                    find_path = os.path.join(root, filename)
                    break
            if not find_path:
                return None
            path = find_path

        try:
            with rasterio.open(path) as src:
                # Transform lat/lon to pixel coordinates
                # Note: This assumes the TIFF is in EPSG:4326 or we need to transform
                # For simplicity in this hackathon, we assume typical Sentinel/Landsat CRS
                py, px = src.index(lon, lat)
                window = rasterio.windows.Window(px, py, 1, 1)
                data = src.read(1, window=window)
                return float(data[0][0])
        except Exception as e:
            print(f"Error reading TIFF {layer_key}: {e}")
            return None

    def get_naples_context(self) -> Dict[str, Any]:
        """
        Returns a context dictionary for a central Naples location.
        """
        # Central Naples approx coord
        lat, lon = 40.8518, 14.2681
        return {
            "suhi": self.get_value_at_coord("suhi", lat, lon),
            "albedo": self.get_value_at_coord("albedo", lat, lon),
            "hpr": self.get_value_at_coord("hpr", lat, lon),
            "flood": self.get_value_at_coord("flood", lat, lon)
        }
