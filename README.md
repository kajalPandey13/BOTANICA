# AI Plant Disease Prediction System

A full-stack AI system for diagnosing plant leaf diseases from images using a React frontend, a Flask backend, and a TensorFlow Lite machine learning classification model.

---

## Folder Structure

```text
project/ (workspace root)
│
├── backend/
│   ├── app.py                      # Flask Application Entry Point
│   ├── requirements.txt            # Python Dependencies
│   ├── utils.py                    # Helper and Response Utilities
│   │
│   ├── model/
│   │   └── model.tflite            # TensorFlow Lite Model File (31 plant categories)
│   │
│   ├── routes/
│   │   └── predict.py              # Prediction Routing Blueprint (/api/predict)
│   │
│   ├── services/
│   │   └── inference.py            # Image Preprocessing & TFLite Model Execution
│   │
│   └── uploads/                    # Temporary storage for uploaded files (cleared after use)
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx          # Top Navigation Bar with Page NavLinks
│   │   │   ├── HeroSection.jsx     # Landing page hero visual & CTA banner
│   │   │   ├── UploadCard.jsx      # Drag & Drop upload handler with image previews
│   │   │   ├── PredictionCard.jsx  # Styled layout displaying diagnosis scores
│   │   │   ├── Loader.jsx          # Circular spinner loading step visualizer
│   │   │   └── Footer.jsx          # Bottom Copyright & Quick links navbar
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.jsx            # landing page showcasing crop diagnostic features
│   │   │   ├── Predict.jsx         # Diagnostic page managing upload state wizards
│   │   │   ├── About.jsx           # Tech stack details and architecture description
│   │   │   └── Contact.jsx         # Contact forms with mock validations
│   │   │
│   │   ├── services/
│   │   │   └── .gitkeep            # Stubs for API request modules
│   │   │
│   │   ├── assets/
│   │   │   └── .gitkeep            # Static graphics assets folder
│   │   │
│   │   ├── App.jsx                 # Configures global routes (Home, Predict, etc.)
│   │   └── main.jsx                # Application mount element linking global css
│   │
│   ├── public/
│   │   └── .gitkeep                # Public static folder (favicons, etc.)
│   │
│   ├── package.json                # Project dependencies (React Router, Axios, etc.)
│   ├── vite.config.js              # Vite server config containing proxy configs
│   ├── tailwind.config.js          # Tailwind custom plant theme configs
│   ├── postcss.config.js           # PostCSS configuration for styling compilation
│   └── index.html                  # Root HTML mounting React
│
└── README.md                       # Documentation
```

---

## Tech Stack

### Frontend
* **React.js (Vite)**: Rapid hot-reloading SPA framework.
* **React Router Dom (v6)**: Handles multi-page navigation client-side.
* **Tailwind CSS**: Utility-first CSS framework with custom botanical color extensions.
* **Axios**: HTTP client configured to request the Flask prediction server.
* **Lucide React**: Clean SVG icons.

### Backend
* **Flask**: Lightweight server framework.
* **Flask-CORS**: Enables cross-origin request compatibility.
* **TensorFlow**: Loaded to run TensorFlow Lite inference (`tf.lite.Interpreter`).
* **Pillow & NumPy**: Core tools for image loading, resizing, and array transformation.

---

## Setup & Running the Application

### 1. Run the Flask Backend
Make sure Python 3.8+ is installed on your local machine.

```bash
# Open terminal inside 'backend' folder
cd backend

# Install python dependencies
pip install -r requirements.txt

# Start the Flask app
python app.py
```
The server starts on `http://localhost:5000`.

### 2. Run the React Frontend
Make sure Node.js (v18+) is installed on your local machine.

```bash
# Open a new terminal inside the 'frontend' folder
cd frontend

# Install node dependencies
npm install

# Start the Vite local development server
npm run dev
```
The dev server launches on `http://localhost:5173`. 

Vite is pre-configured with a proxy so that all frontend queries starting with `/api` are automatically forwarded to the Flask server at `http://localhost:5000`.

---

## Backend API Endpoints

### 1. Health Status
* **URL**: `/health`
* **Method**: `GET`
* **Response**:
  ```json
  {
    "message": "Server is up and running",
    "status": "healthy"
  }
  ```

### 2. Run Plant Diagnosis
* **URL**: `/api/predict`
* **Method**: `POST`
* **Payload**: `multipart/form-data` containing image in `file` parameter.
* **Response**:
  ```json
  {
    "prediction": "Tomato Early Blight",
    "confidence": "97%"
  }
  ```
