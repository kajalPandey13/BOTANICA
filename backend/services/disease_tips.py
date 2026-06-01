# ============================================================
# FILE: backend/services/disease_tips.py
# ============================================================

DISEASE_TIPS = {
    "Apple Apple Scab": "Remove and destroy fallen leaves. Apply fungicides like Captan or Mancozeb early in the season.",
    "Apple Black Rot": "Prune out dead or diseased branches. Remove mummified fruit. Apply appropriate fungicides.",
    "Apple Cedar Apple Rust": "Remove nearby cedar hosts if possible. Apply fungicides containing myclobutanil.",
    "Apple Healthy": "Your apple tree looks great! Continue standard watering and pruning practices.",
    "Blueberry Healthy": "Your blueberry plant is healthy! Maintain acidic soil (pH 4.5-5.5) and consistent watering.",
    "Cherry (Including Sour Cherry) Powdery Mildew": "Prune to improve air circulation. Apply sulfur or potassium bicarbonate based fungicides.",
    "Cherry (Including Sour Cherry) Healthy": "Your cherry tree is healthy! Ensure good drainage and annual pruning.",
    "Corn (Maize) Cercospora Leaf Spot Gray Leaf Spot": "Use resistant hybrids. Practice crop rotation and deep tillage to bury residue.",
    "Corn (Maize) Common Rust ": "Apply fungicides early if pustules appear. Plant rust-resistant varieties.",
    "Corn (Maize) Northern Leaf Blight": "Rotate crops and manage crop debris. Apply foliar fungicides if severe.",
    "Corn (Maize) Healthy": "Your corn looks healthy! Ensure adequate nitrogen and consistent watering.",
    "Grape Black Rot": "Remove infected mummies from vines. Apply fungicides from early bloom through berry touch.",
    "Grape Esca (Black Measles)": "Remove and burn infected wood. Avoid large pruning wounds during wet weather.",
    "Grape Leaf Blight (Isariopsis Leaf Spot)": "Improve air circulation through canopy management. Apply protective fungicides.",
    "Grape Healthy": "Your grape vine is healthy! Continue regular pruning and canopy management.",
    "Orange Haunglongbing (Citrus Greening)": "Remove infected trees to prevent spread. Control the Asian citrus psyllid insects.",
    "Peach Bacterial Spot": "Plant resistant varieties. Apply copper-based bactericides during leaf drop and dormant periods.",
    "Peach Healthy": "Your peach tree is healthy! Continue routine dormant sprays and pruning.",
    "Pepper, Bell Bacterial Spot": "Use disease-free seed and transplants. Apply copper fungicides and avoid overhead watering.",
    "Pepper, Bell Healthy": "Your bell pepper plant is healthy! Ensure consistent soil moisture and fertilizer.",
    "Potato Early Blight": "Practice crop rotation. Apply fungicides like chlorothalonil when symptoms first appear.",
    "Potato Late Blight": "Destroy cull piles and volunteers. Apply protective fungicides regularly. Highly contagious!",
    "Potato Healthy": "Your potato plant is healthy! Keep soil consistently moist but not waterlogged.",
    "Raspberry Healthy": "Your raspberry plant is healthy! Prune out old canes after harvest to maintain airflow.",
    "Soybean Healthy": "Your soybean plant is healthy! Maintain good weed control and monitor for pests.",
    "Squash Powdery Mildew": "Plant resistant varieties. Apply neem oil or sulfur-based fungicides at first sign of white spots.",
    "Strawberry Leaf Scorch": "Remove infected leaves. Ensure good plant spacing for airflow. Apply appropriate fungicides.",
    "Strawberry Healthy": "Your strawberry plant is healthy! Keep fruit off the soil using mulch.",
    "Tomato Bacterial Spot": "Avoid overhead watering. Rotate crops. Apply copper-based sprays early.",
    "Tomato Early Blight": "Stake plants for better airflow. Apply mulch to prevent soil splashing. Use fungicides.",
    "Tomato Healthy": "Your tomato plant is healthy! Continue deep watering and regular feeding."
}

def get_tip_for_disease(disease_name):
    # Normalize name helper to ignore spaces, cases, and punctuation
    def normalize(name):
        return "".join(c.lower() for c in name if c.isalnum())

    normalized_name = normalize(disease_name)
    for key, val in DISEASE_TIPS.items():
        if normalize(key) == normalized_name:
            return val

    # Try exact match as fallback
    if disease_name in DISEASE_TIPS:
        return DISEASE_TIPS[disease_name]
    
    # Fallback default responses
    if "healthy" in disease_name.lower():
        return "Your plant looks healthy! Keep up the good work with regular watering and care."
    
    return "Ensure the plant has adequate water and sunlight. Consider isolating it to prevent potential spread while monitoring symptoms."
