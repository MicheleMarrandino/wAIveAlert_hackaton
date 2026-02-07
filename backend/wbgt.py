import math

def calculate_wbgt(temp_c, humidity, wind_speed=1.0, radiation=0):
    """
    Simplified WBGT calculation for demonstration.
    WBGT = 0.7 * Twb + 0.2 * Tg + 0.1 * Td
    In the absence of full instrumentation, we use a simplified formula:
    WBGT = f(temp, humidity, wind)
    """
    # Simple approximation of Wet Bulb Temperature (Stull's formula)
    twb = temp_c * math.atan(0.151977 * math.sqrt(humidity + 8.313659)) + \
          math.atan(temp_c + humidity) - math.atan(humidity - 1.676331) + \
          0.00391838 * (humidity ** 1.5) * math.atan(0.023101 * humidity) - \
          4.460338
    
    # Simple WBGT approximation: 0.7 * Twb + 0.3 * Temp (assuming indoor/shaded globe temp)
    # If radiation is high, Tg would be higher than Temp.
    tg = temp_c + (radiation * 0.05) / (wind_speed + 1)
    
    wbgt = 0.7 * twb + 0.3 * tg
    return wbgt

def get_risk_level(wbgt):
    if wbgt < 25:
        return "Low Risk"
    elif 25 <= wbgt < 28:
        return "Moderate Risk"
    elif 28 <= wbgt < 31:
        return "High Risk"
    else:
        return "Very High / Extreme Risk"

if __name__ == "__main__":
    # Test cases
    tests = [
        (35, 60), # Hot and Humid
        (25, 40), # Mild
        (40, 30), # Very Hot and Dry
    ]
    for t, h in tests:
        w = calculate_wbgt(t, h)
        print(f"Temp: {t}C, Humidity: {h}% -> WBGT: {w:.1f}C ({get_risk_level(w)})")
