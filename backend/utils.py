import os
from flask import jsonify

# Set of allowed file extensions for image uploads
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg'}

def allowed_file(filename):
    """
    Check if the file extension is one of the allowed image formats.
    
    Parameters:
        filename (str): The name of the file uploaded.
        
    Returns:
        bool: True if the file is an allowed image format, False otherwise.
    """
    # Check if file has a dot and the extension after the dot is in ALLOWED_EXTENSIONS
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def get_success_response(data, message="Success", status_code=200):
    """
    Create a standardized JSON success response.
    
    Parameters:
        data (dict/list): The payload to send back.
        message (str): A friendly status message.
        status_code (int): HTTP status code.
        
    Returns:
        tuple: (Flask Response, HTTP status code)
    """
    return jsonify({
        "status": "success",
        "message": message,
        "data": data
    }), status_code

def get_error_response(message="An error occurred", status_code=400):
    """
    Create a standardized JSON error response.
    
    Parameters:
        message (str): A description of the error.
        status_code (int): HTTP status code.
        
    Returns:
        tuple: (Flask Response, HTTP status code)
    """
    return jsonify({
        "status": "error",
        "message": message
    }), status_code
