import google.generativeai as genai
import os
from typing import List, Dict

class GeminiAlertGenerator:
    def __init__(self, api_key: str = None):
        self.api_key = api_key or os.environ.get("GEMINI_API_KEY")
        if self.api_key:
            genai.configure(api_key=self.api_key)
            self.model = genai.GenerativeModel('gemini-flash-latest')
        else:
            self.model = None

    async def generate_alert(self, context: Dict) -> Dict:
        """
        Generates a contextual alert based on environmental data.
        Context looks like: {
            "wbgt": 32.5,
            "risk_level": "Extreme",
            "urban_heat_island": "+4.5C",
            "albedo": "0.15",
            "flights": 12
        }
        """
        if not self.model:
            return {
                "title": f"Heat Alert: {context.get('risk_level')}",
                "message": f"WBGT reached {context.get('wbgt')}°C in Naples. Urban Heat Island effect is high."
            }

        prompt = f"""
        You are an advanced Early Warning AI for Naples, Italy. 
        Analyze the following data and generate a concise, urgent, and professional alert message for the dashboard.
        
        DATA:
        - WBGT (Wet-Bulb Globe Temperature): {context.get('wbgt')}°C
        - Risk Level: {context.get('risk_level')}
        - Urban Heat Island (SUHI): {context.get('urban_heat_island')}
        - Typical Albedo in area: {context.get('albedo')}
        - Aircraft Activity: {context.get('flights')} flights active
        
        Return a JSON object with:
        "title": A short catchy header (max 5 words)
        "message": A professional alert describing the risk and a brief recommendation (max 30 words)
        """
        
        try:
            response = self.model.generate_content(prompt)
            text = response.text
            
            # Clean up potential markdown formatting
            if "```json" in text:
                text = text.split("```json")[1].split("```")[0].strip()
            elif "```" in text:
                text = text.split("```")[1].split("```")[0].strip()
            
            import json
            try:
                data = json.loads(text)
                return {
                    "title": data.get("title", f"AI: {context.get('risk_level')} Heat Risk"),
                    "message": data.get("message", text[:200])
                }
            except:
                return {
                    "title": f"AI: {context.get('risk_level')} Heat Risk",
                    "message": text.strip()[:200]
                }
        except Exception as e:
            return {"title": "AI Error", "message": f"Integration error: {str(e)}"}
