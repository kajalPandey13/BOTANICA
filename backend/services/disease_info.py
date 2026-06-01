# ============================================================
# FILE: backend/services/disease_info.py
#
# PURPOSE: Comprehensive disease information for all 31 classes
#   in the PlantVillage dataset. Used by the PDF report generator
#   to provide detailed analysis reports.
# ============================================================

DISEASE_INFO = {
    "Apple Apple Scab": {
        "description": "Apple scab is a fungal disease caused by Venturia inaequalis. It is one of the most common and serious diseases of apple trees worldwide, causing dark, scaly lesions on leaves, fruit, and sometimes twigs.",
        "symptoms": [
            "Olive-green to dark brown velvety spots on leaves",
            "Distorted, cracked, or scabby lesions on fruit",
            "Premature leaf drop in severe infections",
            "Stunted or misshapen fruit development"
        ],
        "causes": [
            "Fungus Venturia inaequalis",
            "Overwintering in fallen infected leaves",
            "Spread by wind and rain splash in spring",
            "Thrives in cool, wet weather conditions"
        ],
        "precautions": [
            "Remove and destroy fallen leaves in autumn",
            "Ensure proper spacing between trees for airflow",
            "Avoid overhead irrigation",
            "Plant resistant apple cultivars"
        ],
        "cure": [
            "Apply fungicides containing Captan or Mancozeb early in season",
            "Use myclobutanil-based sprays during active infection",
            "Prune infected branches and destroy cuttings",
            "Apply lime sulfur during dormant season"
        ],
        "fertilizers": [
            "Balanced NPK (10-10-10) fertilizer in early spring",
            "Calcium-rich amendments to strengthen cell walls",
            "Compost application for improved soil health"
        ],
        "pesticides": [
            "Captan 50 WP (2g/L water)",
            "Mancozeb 75 WP (2.5g/L water)",
            "Myclobutanil (Rally) fungicide",
            "Sulfur-based fungicides for organic treatment"
        ],
        "prevention_tips": [
            "Rake and destroy fallen leaves each autumn",
            "Maintain good air circulation through pruning",
            "Apply preventive fungicide sprays in early spring",
            "Monitor weather forecasts for scab-favorable conditions"
        ]
    },
    "Apple Black Rot": {
        "description": "Apple black rot is caused by the fungus Botryosphaeria obtusa. It affects fruit, leaves, and bark, producing characteristic 'frog-eye' leaf spots and causing fruit to rot and mummify on the tree.",
        "symptoms": [
            "Circular brown lesions with purple margins on leaves (frog-eye spots)",
            "Large, expanding brown to black rot on fruit",
            "Cankers on branches with rough, cracked bark",
            "Mummified fruit remaining on the tree through winter"
        ],
        "causes": [
            "Fungus Botryosphaeria obtusa",
            "Spread through cankers on dead wood",
            "Mummified fruit serves as inoculum source",
            "Warm, humid conditions promote infection"
        ],
        "precautions": [
            "Prune out dead or diseased wood regularly",
            "Remove mummified fruit from trees and ground",
            "Maintain tree vigor through proper nutrition",
            "Avoid wounding trees during wet periods"
        ],
        "cure": [
            "Apply Captan or Thiophanate-methyl fungicides",
            "Remove all canker-bearing wood with clean cuts",
            "Apply wound dressings to large pruning cuts",
            "Copper-based sprays during dormant season"
        ],
        "fertilizers": [
            "Balanced NPK fertilizer for tree vigor",
            "Potassium supplements to improve disease resistance",
            "Organic compost for sustained nutrition"
        ],
        "pesticides": [
            "Captan 50 WP fungicide",
            "Thiophanate-methyl (Topsin-M)",
            "Copper hydroxide sprays",
            "Mancozeb 75 WP"
        ],
        "prevention_tips": [
            "Remove all dead wood and mummified fruit annually",
            "Keep orchard floor clean of debris",
            "Apply preventive fungicides from pink bud stage",
            "Maintain proper tree spacing"
        ]
    },
    "Apple Cedar Apple Rust": {
        "description": "Cedar apple rust is caused by the fungus Gymnosporangium juniperi-virginianae. It requires two hosts to complete its life cycle: apple trees and eastern red cedar (juniper) trees.",
        "symptoms": [
            "Bright orange-yellow spots on upper leaf surface",
            "Small tube-like projections (aecia) on leaf undersides",
            "Spots may develop on fruit causing deformation",
            "Premature defoliation in severe cases"
        ],
        "causes": [
            "Fungus Gymnosporangium juniperi-virginianae",
            "Requires both apple and cedar/juniper hosts",
            "Spores travel up to several miles via wind",
            "Wet spring conditions favor spore release"
        ],
        "precautions": [
            "Remove cedar/juniper trees within 2-mile radius if possible",
            "Plant rust-resistant apple varieties",
            "Scout for galls on nearby cedars in late winter",
            "Apply protective fungicides before infection period"
        ],
        "cure": [
            "Apply myclobutanil (Rally) fungicide at pink bud stage",
            "Triadimefon-based fungicides during bloom",
            "Remove heavily infected leaves to reduce spread",
            "Treat cedar galls before they produce spores"
        ],
        "fertilizers": [
            "Balanced fertilization to maintain tree health",
            "Avoid excessive nitrogen which promotes susceptible growth",
            "Potassium supplements for disease resistance"
        ],
        "pesticides": [
            "Myclobutanil (Rally/Immunox)",
            "Triadimefon (Bayleton)",
            "Mancozeb 75 WP as protectant",
            "Propiconazole fungicide"
        ],
        "prevention_tips": [
            "Plant resistant varieties like Liberty or Enterprise",
            "Remove nearby cedar and juniper hosts",
            "Begin fungicide applications at pink bud stage",
            "Monitor weather for rain events during spring"
        ]
    },
    "Apple Healthy": {
        "description": "This apple leaf shows no signs of disease and represents a healthy, vigorous plant. The leaf exhibits normal coloration, size, and structure indicating proper nutrition and care.",
        "symptoms": ["No disease symptoms detected"],
        "causes": ["Not applicable - plant is healthy"],
        "precautions": [
            "Continue regular monitoring for early disease signs",
            "Maintain proper watering schedule",
            "Keep area around tree clean and weed-free",
            "Schedule regular pruning for air circulation"
        ],
        "cure": ["No treatment needed - plant is healthy"],
        "fertilizers": [
            "Balanced NPK (10-10-10) in early spring",
            "Organic compost application annually",
            "Foliar micronutrient sprays during growing season"
        ],
        "pesticides": ["No pesticides needed for healthy plants"],
        "prevention_tips": [
            "Continue current care practices",
            "Monitor regularly for pest and disease signs",
            "Maintain proper irrigation schedule",
            "Annual soil testing for nutrient levels"
        ]
    },
    "Blueberry Healthy": {
        "description": "This blueberry leaf is healthy and shows no signs of disease. The plant is thriving with proper care and environmental conditions.",
        "symptoms": ["No disease symptoms detected"],
        "causes": ["Not applicable - plant is healthy"],
        "precautions": [
            "Maintain acidic soil pH between 4.5-5.5",
            "Ensure consistent moisture without waterlogging",
            "Mulch with pine bark or sawdust",
            "Protect from extreme heat"
        ],
        "cure": ["No treatment needed - plant is healthy"],
        "fertilizers": [
            "Ammonium sulfate for acidic nutrition",
            "Specialized blueberry fertilizer (acid-loving formula)",
            "Iron chelate if leaves show yellowing"
        ],
        "pesticides": ["No pesticides needed for healthy plants"],
        "prevention_tips": [
            "Maintain soil acidity with sulfur amendments",
            "Keep consistent watering schedule",
            "Prune out old canes for better production",
            "Net plants to protect from birds"
        ]
    },
    "Cherry (Including Sour Cherry) Powdery Mildew": {
        "description": "Powdery mildew on cherry trees is caused by the fungus Podosphaera clandestina. It creates a white, powdery coating on leaves, shoots, and sometimes fruit, reducing photosynthesis and tree vigor.",
        "symptoms": [
            "White powdery coating on leaf surfaces",
            "Curling and distortion of young leaves",
            "Stunted shoot growth",
            "Reduced fruit quality and size"
        ],
        "causes": [
            "Fungus Podosphaera clandestina",
            "Thrives in warm, dry conditions with cool nights",
            "Poor air circulation promotes spread",
            "Overcrowded canopy creates favorable conditions"
        ],
        "precautions": [
            "Prune to improve air circulation in canopy",
            "Avoid excessive nitrogen fertilization",
            "Water at base of tree, not overhead",
            "Plant in areas with good sun exposure"
        ],
        "cure": [
            "Apply sulfur-based fungicides at first sign",
            "Potassium bicarbonate sprays (organic option)",
            "Neem oil application for mild infections",
            "Trifloxystrobin-based systemic fungicides"
        ],
        "fertilizers": [
            "Balanced NPK avoiding excess nitrogen",
            "Potassium-rich fertilizers for disease resistance",
            "Calcium amendments for cell wall strength"
        ],
        "pesticides": [
            "Sulfur fungicide (wettable sulfur)",
            "Potassium bicarbonate (Kaligreen)",
            "Myclobutanil (Rally)",
            "Trifloxystrobin (Flint)"
        ],
        "prevention_tips": [
            "Maintain open canopy through regular pruning",
            "Apply preventive fungicides in early summer",
            "Remove and destroy infected shoots",
            "Ensure adequate spacing between trees"
        ]
    },
    "Cherry (Including Sour Cherry) Healthy": {
        "description": "This cherry leaf is healthy and shows excellent vigor. The leaf displays normal coloration and structure with no signs of disease or pest damage.",
        "symptoms": ["No disease symptoms detected"],
        "causes": ["Not applicable - plant is healthy"],
        "precautions": [
            "Continue annual pruning program",
            "Maintain good drainage around root zone",
            "Monitor for early signs of pest activity",
            "Apply dormant oil spray in late winter"
        ],
        "cure": ["No treatment needed - plant is healthy"],
        "fertilizers": [
            "Balanced NPK fertilizer in early spring",
            "Organic mulch for slow-release nutrients",
            "Micronutrient supplements as needed"
        ],
        "pesticides": ["No pesticides needed for healthy plants"],
        "prevention_tips": [
            "Continue proper watering and pruning",
            "Keep tree base clean of debris",
            "Apply preventive dormant sprays",
            "Monitor for any changes in leaf color"
        ]
    },
    "Corn (Maize) Cercospora Leaf Spot Gray Leaf Spot": {
        "description": "Gray leaf spot of corn is caused by the fungus Cercospora zeae-maydis. It produces rectangular, grayish-tan lesions on leaves that can severely reduce yield by destroying photosynthetic tissue.",
        "symptoms": [
            "Small, rectangular lesions running parallel to leaf veins",
            "Lesions are gray to tan colored",
            "Lesions may coalesce to blight entire leaves",
            "Lower leaves affected first, progressing upward"
        ],
        "causes": [
            "Fungus Cercospora zeae-maydis",
            "Survives in infected corn residue",
            "Thrives in warm, humid conditions",
            "Continuous corn cropping increases risk"
        ],
        "precautions": [
            "Use resistant corn hybrids",
            "Practice crop rotation with non-host crops",
            "Tillage to bury infected crop residue",
            "Avoid planting in areas with poor air drainage"
        ],
        "cure": [
            "Apply strobilurin fungicides (e.g., Azoxystrobin) at VT-R1 stage",
            "Triazole fungicides like Propiconazole",
            "Combined fungicide applications for best control",
            "Remove severely infected plants"
        ],
        "fertilizers": [
            "Balanced NPK with adequate potassium",
            "Nitrogen management to avoid excess",
            "Soil testing for optimal nutrient levels"
        ],
        "pesticides": [
            "Azoxystrobin (Quadris) fungicide",
            "Propiconazole (Tilt) fungicide",
            "Pyraclostrobin + Metconazole combination",
            "Trifloxystrobin (Stratego)"
        ],
        "prevention_tips": [
            "Rotate crops to break disease cycle",
            "Select resistant hybrids for your region",
            "Scout fields regularly from tasseling onwards",
            "Consider tillage to manage residue"
        ]
    },
    "Corn (Maize) Common Rust": {
        "description": "Common rust of corn is caused by the fungus Puccinia sorghi. It produces small, circular to elongate reddish-brown pustules on both leaf surfaces that rupture to release powdery spores.",
        "symptoms": [
            "Small, circular reddish-brown pustules on leaves",
            "Pustules appear on both upper and lower leaf surfaces",
            "Pustules rupture to release powdery brown spores",
            "Severe infections cause premature leaf senescence"
        ],
        "causes": [
            "Fungus Puccinia sorghi",
            "Spores carried by wind from southern regions",
            "Cool to moderate temperatures (60-77°F) favor development",
            "High humidity and extended dew periods"
        ],
        "precautions": [
            "Plant rust-resistant corn hybrids",
            "Monitor fields regularly for early detection",
            "Plant early to avoid peak spore dispersal",
            "Avoid late planting dates"
        ],
        "cure": [
            "Apply foliar fungicides if detected before tasseling",
            "Triazole fungicides (Propiconazole)",
            "Strobilurin fungicides for preventive control",
            "Fungicide application at early infection stages"
        ],
        "fertilizers": [
            "Adequate nitrogen for healthy plant growth",
            "Balanced potassium for disease resistance",
            "Micronutrient supplements (zinc, manganese)"
        ],
        "pesticides": [
            "Propiconazole (Tilt) fungicide",
            "Azoxystrobin (Quadris)",
            "Mancozeb as protectant",
            "Tebuconazole (Folicur)"
        ],
        "prevention_tips": [
            "Choose resistant hybrids appropriate for your area",
            "Scout fields weekly during growing season",
            "Apply fungicides at first sign of pustules",
            "Monitor rust forecasting services"
        ]
    },
    "Corn (Maize) Northern Leaf Blight": {
        "description": "Northern leaf blight (NLB) is caused by the fungus Exserohilum turcicum. It creates large, cigar-shaped grayish-green to tan lesions on corn leaves, potentially causing significant yield loss.",
        "symptoms": [
            "Large (1-6 inch) cigar-shaped lesions on leaves",
            "Lesions are grayish-green to tan colored",
            "Lesions may coalesce to kill entire leaves",
            "Disease progresses from lower to upper leaves"
        ],
        "causes": [
            "Fungus Exserohilum turcicum (Setosphaeria turcica)",
            "Overwinters in infected corn debris",
            "Moderate temperatures (65-80°F) and high humidity",
            "Heavy dew and frequent rainfall promote spread"
        ],
        "precautions": [
            "Rotate crops to reduce inoculum buildup",
            "Use resistant hybrids with Ht genes",
            "Manage crop residue through tillage",
            "Avoid continuous corn planting"
        ],
        "cure": [
            "Foliar fungicides at tasseling if lesions appear",
            "Azoxystrobin (Quadris) or Propiconazole (Tilt)",
            "Pyraclostrobin-based fungicides",
            "Early application is critical for effectiveness"
        ],
        "fertilizers": [
            "Balanced nitrogen application",
            "Adequate potassium for stalk strength",
            "Soil-test based fertilizer program"
        ],
        "pesticides": [
            "Azoxystrobin (Quadris)",
            "Propiconazole (Tilt)",
            "Pyraclostrobin (Headline)",
            "Mancozeb for protectant coverage"
        ],
        "prevention_tips": [
            "Select hybrids with known NLB resistance",
            "Practice 2-year crop rotation",
            "Scout from V8 stage onwards",
            "Apply fungicides before disease reaches ear leaf"
        ]
    },
    "Corn (Maize) Healthy": {
        "description": "This corn leaf is healthy and shows vigorous growth with no signs of disease. The plant displays excellent coloration and leaf structure.",
        "symptoms": ["No disease symptoms detected"],
        "causes": ["Not applicable - plant is healthy"],
        "precautions": [
            "Continue regular scouting for pests and diseases",
            "Maintain proper irrigation schedule",
            "Monitor soil fertility through the season",
            "Watch for nutrient deficiency symptoms"
        ],
        "cure": ["No treatment needed - plant is healthy"],
        "fertilizers": [
            "Side-dress nitrogen at V6-V8 stage",
            "Balanced potassium and phosphorus",
            "Micronutrient applications (zinc, boron) as needed"
        ],
        "pesticides": ["No pesticides needed for healthy plants"],
        "prevention_tips": [
            "Continue current management practices",
            "Scout fields weekly for any changes",
            "Maintain weed control program",
            "Ensure adequate water during tasseling and grain fill"
        ]
    },
    "Grape Black Rot": {
        "description": "Grape black rot is caused by the fungus Guignardia bidwellii. It is one of the most destructive diseases of grapes in warm, humid climates, causing fruit to rot, shrivel, and mummify on the vine.",
        "symptoms": [
            "Circular tan to brown leaf spots with dark borders",
            "Small black pycnidia visible in leaf spots",
            "Fruit turns brown then black and shrivels (mummifies)",
            "Infected berries become hard, black raisins"
        ],
        "causes": [
            "Fungus Guignardia bidwellii (Phyllosticta ampelicida)",
            "Overwinters in mummified berries and infected canes",
            "Rain splash and wind disperse spores",
            "Warm temperatures (60-90°F) with wetness"
        ],
        "precautions": [
            "Remove and destroy mummified berries from vines and ground",
            "Prune to improve air circulation in canopy",
            "Use drip irrigation instead of overhead sprinklers",
            "Apply preventive fungicides before bloom"
        ],
        "cure": [
            "Myclobutanil (Rally) during early bloom",
            "Mancozeb as protectant from pre-bloom to veraison",
            "Captan fungicide applications",
            "Remove all infected fruit immediately"
        ],
        "fertilizers": [
            "Balanced vine nutrition with moderate nitrogen",
            "Potassium for fruit quality and disease resistance",
            "Calcium sprays for berry skin strength"
        ],
        "pesticides": [
            "Myclobutanil (Rally/Immunox)",
            "Mancozeb 75 WP",
            "Captan 50 WP",
            "Azoxystrobin (Abound)"
        ],
        "prevention_tips": [
            "Sanitation is key - remove all mummies and infected tissue",
            "Begin fungicide program at bud break",
            "Maintain open canopy for air movement",
            "Scout vineyards weekly during growing season"
        ]
    },
    "Grape Esca (Black Measles)": {
        "description": "Esca (also known as Black Measles) is a complex fungal trunk disease caused by multiple fungi including Phaeomoniella chlamydospora, Phaeoacremonium spp., and Fomitiporia mediterranea. It causes progressive vine decline.",
        "symptoms": [
            "Tiger-stripe pattern on leaves (interveinal chlorosis and necrosis)",
            "Dark spots or streaks on berries (measles spots)",
            "Cross-section of trunk shows dark necrotic wood",
            "Sudden wilting of entire shoots (apoplexy) in severe cases"
        ],
        "causes": [
            "Complex of wood-decay fungi",
            "Infection through pruning wounds",
            "Stress factors (drought, excessive crop load) trigger symptoms",
            "Disease develops over several years in trunk wood"
        ],
        "precautions": [
            "Make clean pruning cuts and protect with wound sealant",
            "Avoid pruning during wet weather",
            "Maintain vine balance (crop load vs. canopy)",
            "Remove and burn severely affected vines"
        ],
        "cure": [
            "No complete cure exists for trunk diseases",
            "Trunk renovation (remedial surgery) on affected vines",
            "Sodium arsenite was historically used but is now banned",
            "Focus on prevention and vine replacement"
        ],
        "fertilizers": [
            "Moderate balanced nutrition to reduce stress",
            "Avoid excessive vigor from nitrogen",
            "Foliar micronutrient applications"
        ],
        "pesticides": [
            "Trichoderma-based biological controls on pruning wounds",
            "Boric acid paste on pruning wounds",
            "Tebuconazole trunk injection (experimental)",
            "No highly effective chemical treatment available"
        ],
        "prevention_tips": [
            "Protect pruning wounds with sealant or Trichoderma",
            "Prune during dry weather and late in dormant season",
            "Remove and destroy dead or infected wood",
            "Maintain overall vine health and reduce stress"
        ]
    },
    "Grape Leaf Blight (Isariopsis Leaf Spot)": {
        "description": "Grape leaf blight, also known as Isariopsis leaf spot, is caused by the fungus Pseudocercospora vitis. It creates angular, brown spots on leaves leading to defoliation if not managed.",
        "symptoms": [
            "Angular, dark brown spots on leaves",
            "Spots may have yellow halos",
            "Leaves may curl and become brittle",
            "Premature defoliation in severe cases"
        ],
        "causes": [
            "Fungus Pseudocercospora vitis (Isariopsis clavispora)",
            "Favored by warm, wet conditions",
            "Poor air circulation in dense canopies",
            "Spread by rain splash and wind"
        ],
        "precautions": [
            "Maintain open canopy through proper training and pruning",
            "Remove infected leaves to reduce inoculum",
            "Ensure good air circulation between vines",
            "Avoid overhead irrigation"
        ],
        "cure": [
            "Apply copper-based fungicides (Bordeaux mixture)",
            "Mancozeb as protective fungicide",
            "Carbendazim for systemic control",
            "Remove severely infected leaves"
        ],
        "fertilizers": [
            "Balanced NPK fertilization",
            "Potassium for disease resistance",
            "Avoid excess nitrogen"
        ],
        "pesticides": [
            "Copper oxychloride",
            "Mancozeb 75 WP",
            "Carbendazim 50 WP",
            "Chlorothalonil (Daconil)"
        ],
        "prevention_tips": [
            "Train vines for maximum air circulation",
            "Apply preventive fungicides during wet periods",
            "Remove fallen leaves from vineyard floor",
            "Monitor humidity levels in canopy"
        ]
    },
    "Grape Healthy": {
        "description": "This grape leaf is healthy and shows excellent condition. The vine is producing normal, vigorous growth with no signs of disease or nutritional deficiency.",
        "symptoms": ["No disease symptoms detected"],
        "causes": ["Not applicable - plant is healthy"],
        "precautions": [
            "Continue regular vineyard monitoring",
            "Maintain proper training and trellising",
            "Follow integrated pest management practices",
            "Schedule regular canopy management"
        ],
        "cure": ["No treatment needed - plant is healthy"],
        "fertilizers": [
            "Moderate nitrogen in early spring",
            "Potassium for fruit quality",
            "Foliar zinc and boron applications"
        ],
        "pesticides": ["No pesticides needed for healthy plants"],
        "prevention_tips": [
            "Continue current vineyard management",
            "Maintain balanced vine growth",
            "Scout regularly for early disease signs",
            "Keep vineyard floor clean"
        ]
    },
    "Orange Haunglongbing (Citrus Greening)": {
        "description": "Huanglongbing (HLB), also known as citrus greening disease, is caused by the bacterium Candidatus Liberibacter asiaticus. It is the most devastating citrus disease worldwide, transmitted by the Asian citrus psyllid insect.",
        "symptoms": [
            "Asymmetric blotchy mottling of leaves (not uniform yellowing)",
            "Small, lopsided, bitter, and hard green fruit",
            "Yellow shoots (yellow dragon symptom)",
            "Twig dieback and overall tree decline"
        ],
        "causes": [
            "Bacterium Candidatus Liberibacter asiaticus",
            "Transmitted by Asian citrus psyllid (Diaphorina citri)",
            "Can also spread through grafting with infected material",
            "Long latent period before symptoms appear"
        ],
        "precautions": [
            "Control Asian citrus psyllid populations aggressively",
            "Use certified disease-free nursery stock only",
            "Scout regularly for psyllid presence",
            "Remove and destroy confirmed infected trees"
        ],
        "cure": [
            "No cure exists for HLB-infected trees",
            "Nutrient therapy (enhanced foliar nutrition) to extend tree life",
            "Thermotherapy (heat treatment) is experimental",
            "Antibiotic trunk injections (oxytetracycline) in some regions"
        ],
        "fertilizers": [
            "Enhanced micronutrient foliar sprays (Mn, Zn, B, Fe)",
            "Frequent low-dose fertilization program",
            "Extra potassium for fruit quality maintenance"
        ],
        "pesticides": [
            "Imidacloprid soil drench for psyllid control",
            "Dimethoate foliar spray for psyllid",
            "Spinosad (organic psyllid control)",
            "Kaolin clay barriers against psyllid feeding"
        ],
        "prevention_tips": [
            "Intensive psyllid management is the only effective prevention",
            "Use only certified disease-free planting material",
            "Implement area-wide psyllid management programs",
            "Report suspected HLB to agricultural authorities"
        ]
    },
    "Peach Bacterial Spot": {
        "description": "Bacterial spot of peach is caused by Xanthomonas arboricola pv. pruni. It causes lesions on leaves, fruit, and twigs, leading to defoliation, poor fruit quality, and weakened trees.",
        "symptoms": [
            "Small, angular, water-soaked spots on leaves",
            "Spots become purple-brown with yellow halos",
            "Fruit develops shallow, brown, cracked pits",
            "Premature leaf drop and twig dieback"
        ],
        "causes": [
            "Bacterium Xanthomonas arboricola pv. pruni",
            "Spread by wind-driven rain",
            "Enters through stomata and wounds",
            "Warm, wet weather favors disease"
        ],
        "precautions": [
            "Plant resistant or tolerant varieties",
            "Avoid overhead irrigation",
            "Protect trees from wind damage",
            "Maintain proper nutrition for tree health"
        ],
        "cure": [
            "Copper-based bactericides during fall leaf drop",
            "Oxytetracycline sprays during bloom (where permitted)",
            "Remove severely infected branches",
            "Combine copper with mancozeb for better efficacy"
        ],
        "fertilizers": [
            "Moderate nitrogen to avoid excess succulent growth",
            "Balanced NPK for overall tree health",
            "Calcium and zinc micronutrients"
        ],
        "pesticides": [
            "Copper hydroxide (Kocide 3000)",
            "Copper sulfate (Bordeaux mixture)",
            "Oxytetracycline (Mycoshield)",
            "Copper + mancozeb tank mix"
        ],
        "prevention_tips": [
            "Choose resistant cultivars for your region",
            "Apply copper sprays at leaf fall and during dormancy",
            "Avoid working with trees when wet",
            "Maintain windbreaks to reduce injury"
        ]
    },
    "Peach Healthy": {
        "description": "This peach leaf is healthy and shows vigorous growth with proper coloration. The tree is performing well with no signs of disease or stress.",
        "symptoms": ["No disease symptoms detected"],
        "causes": ["Not applicable - plant is healthy"],
        "precautions": [
            "Apply dormant oil sprays in late winter",
            "Maintain proper thinning for fruit quality",
            "Regular pruning for open center form",
            "Monitor for peach tree borers"
        ],
        "cure": ["No treatment needed - plant is healthy"],
        "fertilizers": [
            "Nitrogen in early spring before bloom",
            "Balanced NPK for fruit production",
            "Foliar zinc and boron during growing season"
        ],
        "pesticides": ["No pesticides needed for healthy plants"],
        "prevention_tips": [
            "Continue dormant season spray program",
            "Maintain good sanitation practices",
            "Regular monitoring for any changes",
            "Proper irrigation during fruit development"
        ]
    },
    "Pepper, Bell Bacterial Spot": {
        "description": "Bacterial spot of bell pepper is caused by Xanthomonas species. It is one of the most common bacterial diseases affecting peppers, causing leaf spots, fruit lesions, and significant yield loss.",
        "symptoms": [
            "Small, dark, water-soaked spots on leaves",
            "Spots become angular with yellow margins",
            "Raised, scab-like bumps on fruit",
            "Defoliation in severe cases"
        ],
        "causes": [
            "Xanthomonas euvesicatoria and related species",
            "Seed-borne and spread by rain splash",
            "Warm (75-86°F), wet conditions favor disease",
            "Enters through stomata and wounds"
        ],
        "precautions": [
            "Use pathogen-free certified seed",
            "Avoid overhead irrigation",
            "Practice 2-3 year crop rotation",
            "Do not handle plants when wet"
        ],
        "cure": [
            "Copper-based sprays (copper hydroxide)",
            "Combine copper with mancozeb for improved control",
            "Acibenzolar-S-methyl (Actigard) as plant defense inducer",
            "Remove severely infected plants"
        ],
        "fertilizers": [
            "Balanced NPK for steady growth",
            "Calcium supplements to prevent blossom end rot",
            "Avoid excessive nitrogen"
        ],
        "pesticides": [
            "Copper hydroxide (Kocide 3000)",
            "Mancozeb + copper tank mix",
            "Acibenzolar-S-methyl (Actigard)",
            "Fixed copper fungicides"
        ],
        "prevention_tips": [
            "Always use disease-free seed and transplants",
            "Practice strict crop rotation",
            "Apply copper sprays preventively in wet weather",
            "Sanitize tools and equipment between fields"
        ]
    },
    "Pepper, Bell Healthy": {
        "description": "This bell pepper leaf is healthy and showing excellent growth. The plant has good color, structure, and appears free of any disease or pest damage.",
        "symptoms": ["No disease symptoms detected"],
        "causes": ["Not applicable - plant is healthy"],
        "precautions": [
            "Maintain consistent soil moisture",
            "Provide adequate spacing between plants",
            "Monitor for aphids and other pests",
            "Use mulch to maintain soil temperature"
        ],
        "cure": ["No treatment needed - plant is healthy"],
        "fertilizers": [
            "Balanced vegetable fertilizer",
            "Calcium supplements for fruit quality",
            "Epsom salt (magnesium sulfate) foliar spray"
        ],
        "pesticides": ["No pesticides needed for healthy plants"],
        "prevention_tips": [
            "Continue current care practices",
            "Monitor for pest activity",
            "Maintain consistent watering",
            "Harvest fruit regularly to encourage production"
        ]
    },
    "Potato Early Blight": {
        "description": "Early blight of potato is caused by the fungus Alternaria solani. It creates characteristic target-like concentric ring lesions on leaves and can significantly reduce tuber yield and quality.",
        "symptoms": [
            "Dark brown lesions with concentric rings (target spots)",
            "Lesions first appear on older, lower leaves",
            "Yellow chlorotic tissue surrounding lesions",
            "Premature defoliation reduces tuber size"
        ],
        "causes": [
            "Fungus Alternaria solani",
            "Survives in infected plant debris in soil",
            "Warm temperatures (75-85°F) with alternating wet/dry periods",
            "Stressed plants (poor nutrition, drought) more susceptible"
        ],
        "precautions": [
            "Practice crop rotation (3+ years away from potatoes/tomatoes)",
            "Remove and destroy infected plant debris",
            "Maintain adequate plant nutrition especially nitrogen",
            "Use certified disease-free seed potatoes"
        ],
        "cure": [
            "Chlorothalonil (Bravo/Daconil) fungicide",
            "Mancozeb as protectant at first symptom",
            "Azoxystrobin for systemic protection",
            "Alternate fungicide classes to prevent resistance"
        ],
        "fertilizers": [
            "Adequate nitrogen to prevent stress-induced susceptibility",
            "Balanced NPK for vigorous growth",
            "Foliar calcium and magnesium supplements"
        ],
        "pesticides": [
            "Chlorothalonil (Daconil/Bravo)",
            "Mancozeb 75 WP",
            "Azoxystrobin (Quadris)",
            "Difenoconazole (Score)"
        ],
        "prevention_tips": [
            "Rotate with non-solanaceous crops for 3+ years",
            "Maintain adequate nitrogen fertility",
            "Begin fungicide program before symptoms appear",
            "Remove volunteer potato plants"
        ]
    },
    "Potato Late Blight": {
        "description": "Late blight of potato is caused by the oomycete Phytophthora infestans — the same pathogen responsible for the Irish Potato Famine. It is one of the most destructive plant diseases, capable of destroying entire fields within days.",
        "symptoms": [
            "Large, dark, water-soaked lesions on leaves",
            "White fuzzy mold growth on leaf undersides",
            "Rapid browning and collapse of entire plant (within days)",
            "Firm, brown rot on tubers with reddish-brown granular flesh"
        ],
        "causes": [
            "Oomycete Phytophthora infestans",
            "Spread rapidly by windborne sporangia",
            "Cool (50-60°F), wet, and humid conditions ideal",
            "Can survive on cull piles, volunteers, and infected tubers"
        ],
        "precautions": [
            "Destroy cull piles and volunteer plants immediately",
            "Use certified disease-free seed potatoes",
            "Plant resistant varieties when available",
            "Monitor late blight forecasting systems"
        ],
        "cure": [
            "Apply fungicides IMMEDIATELY at first sign",
            "Metalaxyl/Mefenoxam (Ridomil Gold) for systemic protection",
            "Chlorothalonil as protectant between systemic applications",
            "Destroy severely infected fields to prevent spread"
        ],
        "fertilizers": [
            "Balanced nutrition for plant vigor",
            "Avoid excessive nitrogen which promotes dense, humid canopies",
            "Adequate potassium for tuber quality"
        ],
        "pesticides": [
            "Metalaxyl/Mefenoxam (Ridomil Gold)",
            "Chlorothalonil (Bravo/Daconil)",
            "Cymoxanil + Mancozeb (Curzate M)",
            "Fluopicolide (Presidio)"
        ],
        "prevention_tips": [
            "This disease is HIGHLY CONTAGIOUS - act immediately",
            "Destroy ALL cull piles before planting season",
            "Use resistant varieties and certified seed",
            "Follow regional late blight alert systems"
        ]
    },
    "Potato Healthy": {
        "description": "This potato leaf is healthy and shows excellent growth. The plant appears vigorous with no signs of early blight, late blight, or other diseases.",
        "symptoms": ["No disease symptoms detected"],
        "causes": ["Not applicable - plant is healthy"],
        "precautions": [
            "Continue regular scouting for blight symptoms",
            "Maintain proper hilling of tubers",
            "Monitor soil moisture levels",
            "Watch for Colorado potato beetle"
        ],
        "cure": ["No treatment needed - plant is healthy"],
        "fertilizers": [
            "Side-dress nitrogen at tuber initiation",
            "Adequate potassium for tuber quality",
            "Calcium for scab prevention"
        ],
        "pesticides": ["No pesticides needed for healthy plants"],
        "prevention_tips": [
            "Continue current management practices",
            "Monitor for pest activity",
            "Maintain consistent irrigation",
            "Plan for proper crop rotation next season"
        ]
    },
    "Raspberry Healthy": {
        "description": "This raspberry leaf is healthy and shows normal growth characteristics. The plant has good vigor and coloration with no signs of disease.",
        "symptoms": ["No disease symptoms detected"],
        "causes": ["Not applicable - plant is healthy"],
        "precautions": [
            "Prune out old floricanes after harvest",
            "Maintain good air circulation between canes",
            "Use drip irrigation to keep foliage dry",
            "Mulch to suppress weeds and retain moisture"
        ],
        "cure": ["No treatment needed - plant is healthy"],
        "fertilizers": [
            "Balanced berry fertilizer in early spring",
            "Compost application for organic matter",
            "Avoid excessive nitrogen which promotes disease"
        ],
        "pesticides": ["No pesticides needed for healthy plants"],
        "prevention_tips": [
            "Continue annual pruning program",
            "Remove old canes promptly after fruiting",
            "Monitor for signs of cane blight or spur blight",
            "Maintain weed-free planting area"
        ]
    },
    "Soybean Healthy": {
        "description": "This soybean leaf is healthy and displaying normal growth. The trifoliate leaf shows proper color and structure indicating good nutrition and growing conditions.",
        "symptoms": ["No disease symptoms detected"],
        "causes": ["Not applicable - plant is healthy"],
        "precautions": [
            "Scout regularly for sudden death syndrome",
            "Monitor for soybean cyst nematode",
            "Maintain proper drainage",
            "Practice crop rotation with corn"
        ],
        "cure": ["No treatment needed - plant is healthy"],
        "fertilizers": [
            "Inoculant for nitrogen fixation if new field",
            "Phosphorus and potassium based on soil tests",
            "Micronutrient supplements (manganese, iron) if deficient"
        ],
        "pesticides": ["No pesticides needed for healthy plants"],
        "prevention_tips": [
            "Continue rotation with non-legume crops",
            "Use seed treatments for protection",
            "Monitor for insect pests throughout season",
            "Maintain proper plant population"
        ]
    },
    "Squash Powdery Mildew": {
        "description": "Powdery mildew of squash is primarily caused by Podosphaera xanthii. It creates a distinctive white, powdery coating on leaf surfaces, reducing photosynthesis and plant vigor, ultimately affecting fruit production.",
        "symptoms": [
            "White to gray powdery coating on upper leaf surfaces",
            "Circular powdery spots that expand and coalesce",
            "Yellowing and browning of affected leaves",
            "Premature leaf death reducing fruit quality and yield"
        ],
        "causes": [
            "Fungus Podosphaera xanthii (primary) or Erysiphe cichoracearum",
            "Moderate temperatures (68-80°F) with high humidity",
            "Does NOT require free water on leaves (unlike many fungi)",
            "Shaded conditions and poor air circulation promote disease"
        ],
        "precautions": [
            "Plant resistant squash varieties",
            "Ensure adequate spacing for air circulation",
            "Avoid excessive nitrogen fertilization",
            "Plant in full sun exposure"
        ],
        "cure": [
            "Apply sulfur-based fungicides at first sign",
            "Neem oil spray for organic management",
            "Potassium bicarbonate (Kaligreen) sprays",
            "Chlorothalonil for conventional control"
        ],
        "fertilizers": [
            "Balanced fertilizer avoiding excess nitrogen",
            "Potassium for fruit quality and disease resistance",
            "Silicon supplements to strengthen leaf surfaces"
        ],
        "pesticides": [
            "Sulfur fungicide (wettable sulfur)",
            "Neem oil (organic approved)",
            "Potassium bicarbonate",
            "Myclobutanil (Rally)"
        ],
        "prevention_tips": [
            "Choose powdery mildew-resistant varieties",
            "Maintain adequate plant spacing",
            "Apply preventive fungicides in late summer",
            "Remove and destroy severely infected leaves"
        ]
    },
    "Strawberry Leaf Scorch": {
        "description": "Strawberry leaf scorch is caused by the fungus Diplocarpon earlianum. It creates distinctive dark purple spots surrounded by lighter brown or tan areas on leaves, potentially leading to significant defoliation.",
        "symptoms": [
            "Small, irregular, dark purple spots on upper leaf surface",
            "Spots may coalesce creating a 'scorched' appearance",
            "Affected areas become dry and papery",
            "Severe cases cause complete leaf death and defoliation"
        ],
        "causes": [
            "Fungus Diplocarpon earlianum",
            "Spores spread by splashing rain",
            "Survives on infected leaves from previous season",
            "Warm, wet conditions promote rapid spread"
        ],
        "precautions": [
            "Remove old infected leaves in early spring",
            "Ensure good plant spacing for airflow",
            "Use drip irrigation to keep foliage dry",
            "Select resistant strawberry varieties"
        ],
        "cure": [
            "Apply Captan fungicide at first sign of spots",
            "Copper-based sprays as preventive measure",
            "Mow and renovate beds after harvest",
            "Remove severely infected plants"
        ],
        "fertilizers": [
            "Balanced strawberry fertilizer",
            "Avoid excess nitrogen which promotes susceptible growth",
            "Calcium for plant cell wall strength"
        ],
        "pesticides": [
            "Captan 50 WP",
            "Copper hydroxide",
            "Myclobutanil (Rally)",
            "Azoxystrobin (Abound)"
        ],
        "prevention_tips": [
            "Renovate beds annually after harvest",
            "Remove and destroy old leaves in spring",
            "Apply protective fungicides during wet weather",
            "Maintain good plant spacing and weed control"
        ]
    },
    "Strawberry Healthy": {
        "description": "This strawberry leaf is healthy with good color and structure. The plant shows no signs of leaf scorch, gray mold, or other common diseases.",
        "symptoms": ["No disease symptoms detected"],
        "causes": ["Not applicable - plant is healthy"],
        "precautions": [
            "Keep fruit off soil with straw mulch",
            "Remove runners to maintain plant vigor",
            "Monitor for slugs and other pests",
            "Renovate beds after harvest season"
        ],
        "cure": ["No treatment needed - plant is healthy"],
        "fertilizers": [
            "Balanced berry fertilizer in early spring",
            "Side-dress with compost during growing season",
            "Calcium for fruit firmness"
        ],
        "pesticides": ["No pesticides needed for healthy plants"],
        "prevention_tips": [
            "Continue proper mulching practices",
            "Monitor for pest and disease signs",
            "Harvest ripe fruit promptly",
            "Replace plants every 3-4 years"
        ]
    },
    "Tomato Bacterial Spot": {
        "description": "Bacterial spot of tomato is caused by Xanthomonas species. It creates small, dark, water-soaked spots on leaves, stems, and fruit, leading to defoliation and poor fruit quality in warm, wet conditions.",
        "symptoms": [
            "Small, dark, water-soaked spots on leaves",
            "Spots turn brown with yellow halos",
            "Raised, scab-like spots on green fruit",
            "Leaf drop and reduced fruit quality"
        ],
        "causes": [
            "Xanthomonas vesicatoria and related species",
            "Seed-borne and spread by rain splash",
            "Warm (75-86°F), rainy weather promotes rapid spread",
            "Survives on crop debris and volunteer plants"
        ],
        "precautions": [
            "Use certified disease-free seed and transplants",
            "Avoid overhead watering",
            "Practice 2-3 year crop rotation",
            "Do not work among plants when wet"
        ],
        "cure": [
            "Copper-based bactericides (copper hydroxide)",
            "Copper + mancozeb combination for better control",
            "Acibenzolar-S-methyl (Actigard) as defense inducer",
            "Remove severely infected plants"
        ],
        "fertilizers": [
            "Balanced vegetable fertilizer",
            "Calcium for blossom end rot prevention",
            "Avoid excess nitrogen"
        ],
        "pesticides": [
            "Copper hydroxide (Kocide 3000)",
            "Mancozeb + copper tank mix",
            "Acibenzolar-S-methyl (Actigard)",
            "Fixed copper products"
        ],
        "prevention_tips": [
            "Use only disease-free seed and transplants",
            "Practice strict crop rotation",
            "Apply copper preventively during wet periods",
            "Sanitize stakes, tools, and equipment"
        ]
    },
    "Tomato Early Blight": {
        "description": "Early blight of tomato is caused by Alternaria solani. It is one of the most common tomato diseases, creating characteristic target-spot lesions with concentric rings, typically starting on lower leaves.",
        "symptoms": [
            "Dark brown spots with concentric rings (target/bullseye pattern)",
            "Lower leaves affected first, progressing upward",
            "Yellow tissue surrounding lesions",
            "Stem and fruit lesions in severe cases"
        ],
        "causes": [
            "Fungus Alternaria solani",
            "Survives in soil and infected plant debris",
            "Warm temperatures (75-85°F) with moisture",
            "Stressed and poorly nourished plants are more susceptible"
        ],
        "precautions": [
            "Stake and mulch plants to prevent soil splash",
            "Remove lower leaves touching the ground",
            "Practice crop rotation (avoid solanaceous crops)",
            "Ensure adequate spacing for airflow"
        ],
        "cure": [
            "Chlorothalonil (Daconil) at first symptom",
            "Mancozeb as protectant fungicide",
            "Azoxystrobin for systemic protection",
            "Remove and destroy infected leaves promptly"
        ],
        "fertilizers": [
            "Adequate nitrogen to prevent stress",
            "Balanced NPK for vigorous growth",
            "Calcium for fruit quality",
            "Epsom salt foliar spray for magnesium"
        ],
        "pesticides": [
            "Chlorothalonil (Daconil/Bravo)",
            "Mancozeb 75 WP",
            "Azoxystrobin (Quadris)",
            "Copper-based fungicides as organic option"
        ],
        "prevention_tips": [
            "Mulch to prevent soil splash onto lower leaves",
            "Maintain adequate nutrition, especially nitrogen",
            "Begin fungicide program before symptoms appear",
            "Remove all tomato debris at end of season"
        ]
    },
    "Tomato Healthy": {
        "description": "This tomato leaf is healthy and shows vigorous, disease-free growth. The leaf has proper color, size, and structure indicating good growing conditions.",
        "symptoms": ["No disease symptoms detected"],
        "causes": ["Not applicable - plant is healthy"],
        "precautions": [
            "Continue regular monitoring for pest and disease",
            "Maintain consistent watering schedule",
            "Support plants with proper staking/caging",
            "Remove suckers for better airflow"
        ],
        "cure": ["No treatment needed - plant is healthy"],
        "fertilizers": [
            "Balanced tomato fertilizer (5-10-10)",
            "Calcium supplements for blossom end rot prevention",
            "Side-dress with compost during fruiting"
        ],
        "pesticides": ["No pesticides needed for healthy plants"],
        "prevention_tips": [
            "Continue good cultural practices",
            "Deep water regularly, avoiding foliage",
            "Harvest ripe fruit promptly",
            "Plan crop rotation for next season"
        ]
    }
}


def get_disease_info(disease_name):
    """
    Get comprehensive disease information for a given prediction label.

    Args:
        disease_name (str): The clean prediction label (e.g., "Tomato Early Blight")

    Returns:
        dict: Disease information dict, or a default if not found.
    """
    # Normalize for lookup
    def normalize(name):
        return "".join(c.lower() for c in name if c.isalnum())

    normalized_input = normalize(disease_name)

    for key, info in DISEASE_INFO.items():
        if normalize(key) == normalized_input:
            return info

    # Fallback for unknown diseases
    is_healthy = "healthy" in disease_name.lower()
    return {
        "description": "Your plant appears to be healthy. Continue regular care and monitoring." if is_healthy else "Disease information is being updated for this condition. Please consult a local agricultural expert.",
        "symptoms": ["No symptoms detected"] if is_healthy else ["Refer to agricultural extension services"],
        "causes": ["Not applicable"] if is_healthy else ["Consult with a plant pathologist"],
        "precautions": ["Continue regular monitoring and care"],
        "cure": ["No treatment needed"] if is_healthy else ["Consult agricultural expert for treatment plan"],
        "fertilizers": ["Apply balanced fertilizer as recommended"],
        "pesticides": ["No pesticides needed"] if is_healthy else ["Consult local guidelines"],
        "prevention_tips": ["Maintain good agricultural practices"]
    }
