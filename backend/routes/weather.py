import os
import requests
from flask import Blueprint, request, jsonify
from dotenv import load_dotenv

load_dotenv()

weather_bp = Blueprint('weather', __name__)

WEATHER_API_KEY = os.getenv("OPENWEATHER_API_KEY", "")

@weather_bp.route('/', methods=['GET'])
def get_weather():
    location = request.args.get('location')
    if not location:
        return jsonify({
            "status": "error",
            "message": "Location parameter is required."
        }), 400

    if not WEATHER_API_KEY:
        import time
        time.sleep(0.5)
        # Mock weather response for UI demonstration
        return jsonify({
            "status": "success",
            "data": {
                "temperature": 26,
                "humidity": 65,
                "wind_speed": 4.2,
                "condition": "Clouds",
                "description": "scattered clouds",
                "city": location.capitalize()
            }
        })

    try:
        url = f"http://api.openweathermap.org/data/2.5/weather?q={location}&appid={WEATHER_API_KEY}&units=metric"
        response = requests.get(url)
        data = response.json()

        if response.status_code == 200:
            return jsonify({
                "status": "success",
                "data": {
                    "temperature": data['main']['temp'],
                    "humidity": data['main']['humidity'],
                    "wind_speed": data['wind']['speed'],
                    "condition": data['weather'][0]['main'],
                    "description": data['weather'][0]['description'],
                    "city": data['name']
                }
            })
        else:
            return jsonify({
                "status": "error",
                "message": data.get("message", "Failed to fetch weather data.")
            }), response.status_code

    except Exception as e:
        print(f"Weather API Error: {e}")
        return jsonify({
            "status": "error",
            "message": "An error occurred while fetching weather data."
        }), 500
