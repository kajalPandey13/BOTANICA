import os
from flask import Flask, jsonify
from flask_cors import CORS

# Import the routes/blueprints
from routes.predict import predict_bp
from routes.weather import weather_bp

def create_app():
    """
    Application factory pattern to create and configure the Flask app.
    """
    app = Flask(__name__)
    
    # Enable Cross-Origin Resource Sharing (CORS)
    # This allows our React frontend (running on another port like 5173) to access this backend
    CORS(app)
    
    # Configure the upload folder and limits
    # Limit maximum file size upload to 16 Megabytes to protect server memory
    app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024
    
    # Ensure the uploads directory exists
    uploads_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'uploads')
    os.makedirs(uploads_dir, exist_ok=True)
    
    # Register blueprints with custom prefixes
    # This mounts the routes inside predict.py under '/api' (e.g. /api/predict)
    app.register_blueprint(predict_bp, url_prefix='/api')
    app.register_blueprint(weather_bp, url_prefix='/api/weather')
    
    # Standard health-check or welcome route
    @app.route('/', methods=['GET'])
    def index():
        return jsonify({
            "status": "success",
            "message": "Welcome to the AI Plant Disease Prediction API",
            "endpoints": {
                "health_check": "/health",
                "predict": "/api/predict (POST, form-data file)"
            }
        }), 200

    @app.route('/health', methods=['GET'])
    def health():
        return jsonify({
            "status": "healthy",
            "message": "Server is up and running"
        }), 200
        
    # Global error handlers
    @app.errorhandler(413)
    def request_entity_too_large(error):
        return jsonify({
            "status": "error",
            "message": "Uploaded file is too large. Max size allowed is 16MB."
        }), 413
        
    @app.errorhandler(404)
    def page_not_found(error):
        return jsonify({
            "status": "error",
            "message": "Resource not found."
        }), 404

    @app.errorhandler(500)
    def internal_server_error(error):
        return jsonify({
            "status": "error",
            "message": "An internal server error occurred."
        }), 500

    return app

if __name__ == '__main__':
    # Initialize the Flask application
    app = create_app()
    
    # Run the Flask app on localhost, port 5000
    # Host '0.0.0.0' allows connections from other devices on the same local network
    # debug=True enables auto-reloading of code when changes are made
    print("Starting Flask server on http://localhost:5000...")
    app.run(host='0.0.0.0', port=5000, debug=True)
