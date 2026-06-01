// ============================================================
// FILE: frontend/src/services/translations.js
//
// PURPOSE: Central translation dictionaries for dynamic values
//   (disease names, recommendations/tips, weather conditions)
//   supporting English (en), Hindi (hi), and Gujarati (gu).
// ============================================================

export const DISEASE_TRANSLATIONS = {
  hi: {
    "Apple Apple Scab": "सेब का पपड़ी रोग (स्कैब)",
    "Apple Black Rot": "सेब का काला सड़न",
    "Apple Cedar Apple Rust": "सेब का सीडर सेब जंग रोग",
    "Apple Healthy": "सेब (स्वस्थ)",
    "Blueberry Healthy": "ब्लूबेरी (स्वस्थ)",
    "Cherry (Including Sour Cherry) Powdery Mildew": "चेरी पाउडर जैसी फफूंदी (पाउडर माइल्ड्यू)",
    "Cherry (Including Sour Cherry) Healthy": "चेरी (स्वस्थ)",
    "Corn (Maize) Cercospora Leaf Spot Gray Leaf Spot": "मक्का का ग्रे पत्ता धब्बा रोग",
    "Corn (Maize) Common Rust": "मक्का का सामान्य जंग रोग (रस्ट)",
    "Corn (Maize) Northern Leaf Blight": "मक्का का उत्तरी पत्ता झुलसा रोग",
    "Corn (Maize) Healthy": "मक्का (स्वस्थ)",
    "Grape Black Rot": "अंगूर का काला सड़न",
    "Grape Esca (Black Measles)": "अंगूर का एस्का (काला खसरा)",
    "Grape Leaf Blight (Isariopsis Leaf Spot)": "अंगूर का पत्ता झुलसा रोग",
    "Grape Healthy": "अंगूर (स्वस्थ)",
    "Orange Haunglongbing (Citrus Greening)": "संतरे का सिट्रस ग्रीनिंग (ह्वांगलोंगबिंग)",
    "Peach Bacterial Spot": "आड़ू का जीवाणु जनित धब्बा रोग",
    "Peach Healthy": "आड़ू (स्वस्थ)",
    "Pepper, Bell Bacterial Spot": "शिमला मिर्च का जीवाणु जनित धब्बा रोग",
    "Pepper, Bell Healthy": "शिमला मिर्च (स्वस्थ)",
    "Potato Early Blight": "आलू का अगेती झुलसा रोग (अर्ली ब्लाइट)",
    "Potato Late Blight": "आलू का पछेती झुलसा रोग (लेट ब्लाइट)",
    "Potato Healthy": "आलू (स्वस्थ)",
    "Raspberry Healthy": "रास्पबेरी (स्वस्थ)",
    "Soybean Healthy": "सोयाबीन (स्वस्थ)",
    "Squash Powdery Mildew": "कद्दू वर्गीय फसलों का चूर्णी फफूंद",
    "Strawberry Leaf Scorch": "स्ट्रॉबेरी का पत्ती झुलसा रोग",
    "Strawberry Healthy": "स्ट्रॉबेरी (स्वस्थ)",
    "Tomato Bacterial Spot": "टमाटर का जीवाणु जनित धब्बा रोग",
    "Tomato Early Blight": "टमाटर का अगेती झुलसा रोग (अर्ली ब्लाइट)",
    "Tomato Healthy": "टमाटर (स्वस्थ)"
  },
  gu: {
    "Apple Apple Scab": "સફરજનનું ભીંગડાવાળું ચાઠું (સ્કેબ)",
    "Apple Black Rot": "સફરજનનો કાળો સડો",
    "Apple Cedar Apple Rust": "સફરજનનો સીડર રસ્ટ",
    "Apple Healthy": "સફરજન (સ્વસ્થ)",
    "Blueberry Healthy": "બ્લુબેરી (સ્વસ્થ)",
    "Cherry (Including Sour Cherry) Powdery Mildew": "ચેરી પાવડરી ફૂગ (પાવડરી માઇલ્ડ્યુ)",
    "Cherry (Including Sour Cherry) Healthy": "ચેરી (સ્વસ્થ)",
    "Corn (Maize) Cercospora Leaf Spot Gray Leaf Spot": "મકાઈનો રાખોડી પાન ટપકા રોગ",
    "Corn (Maize) Common Rust": "મકાઈનો સામાન્ય ગેરુ રોગ (રસ્ટ)",
    "Corn (Maize) Northern Leaf Blight": "મકાઈનો ઉત્તરીય પાન સુકારો રોગ",
    "Corn (Maize) Healthy": "મકાઈ (સ્વસ્થ)",
    "Grape Black Rot": "દ્રાક્ષનો કાળો સડો",
    "Grape Esca (Black Measles)": "દ્રાક્ષનો એસ્કા (કાળો ઓરી)",
    "Grape Leaf Blight (Isariopsis Leaf Spot)": "દ્રાક્ષનો પાન સુકારો રોગ",
    "Grape Healthy": "દ્રાક્ષ (સ્વસ્થ)",
    "Orange Haunglongbing (Citrus Greening)": "સંતરાનો સિટરસ ગ્રીનિંગ (હ્વાંગલોંગબિંગ)",
    "Peach Bacterial Spot": "આડુનો બેક્ટેરિયાથી થતો ટપકા રોગ",
    "Peach Healthy": "આડુ (સ્વસ્થ)",
    "Pepper, Bell Bacterial Spot": "શિમલા મરચાનો જીવાણુથી થતો ટપકા રોગ",
    "Pepper, Bell Healthy": "શિમલા મરચા (સ્વસ્થ)",
    "Potato Early Blight": "બટાકાનો આગોતરો સુકારો રોગ",
    "Potato Late Blight": "બટાકાનો પાછોતરો સુકારો રોગ",
    "Potato Healthy": "બટાકા (સ્વસ્થ)",
    "Raspberry Healthy": "રાસ્પબેરી (સ્વસ્થ)",
    "Soybean Healthy": "સોયાબીન (સ્વસ્થ)",
    "Squash Powdery Mildew": "કોળું વર્ગની શાકભાજીની પાવડરી ફૂગ",
    "Strawberry Leaf Scorch": "સ્ટ્રોબેરીનો પાનનો સુકારો રોગ",
    "Strawberry Healthy": "સ્ટ્રોબેરી (સ્વસ્થ)",
    "Tomato Bacterial Spot": "ટામેટાનો જીવાણુથી થતો ટપકા રોગ",
    "Tomato Early Blight": "ટામેટાનો આગોતરો સુકારો રોગ",
    "Tomato Healthy": "ટામેટા (સ્વસ્થ)"
  }
};

export const TIP_TRANSLATIONS = {
  hi: {
    "Apple Apple Scab": "गिरे हुए पत्तों को हटाकर नष्ट कर दें। सीज़न की शुरुआत में कैप्टन या मैनकोज़ेब जैसे कवकनाशी का छिड़काव करें।",
    "Apple Black Rot": "सूखी या बीमार शाखाओं को छाँटें। ममीकृत फलों को हटा दें। उपयुक्त कवकनाशी लगाएं।",
    "Apple Cedar Apple Rust": "यदि संभव हो तो आस-पास के देवदार (सीडर) के पेड़ों को हटा दें। माइक्लोबुटानिल युक्त कवकनाशी का प्रयोग करें।",
    "Apple Healthy": "आपका सेब का पेड़ बहुत अच्छा दिख रहा है! सामान्य सिंचाई और छंटाई जारी रखें।",
    "Blueberry Healthy": "आपका ब्लूबेरी का पौधा स्वस्थ है! मिट्टी की अम्लता (pH 4.5-5.5) और नियमित पानी बनाए रखें।",
    "Cherry (Including Sour Cherry) Powdery Mildew": "हवा के संचार में सुधार के लिए छंटाई करें। सल्फर या पोटेशियम बाइकार्बोनेट आधारित कवकनाशी लगाएं।",
    "Cherry (Including Sour Cherry) Healthy": "आपकी चेरी का पेड़ स्वस्थ है! जल निकासी सुनिश्चित करें और वार्षिक छंटाई करें।",
    "Corn (Maize) Cercospora Leaf Spot Gray Leaf Spot": "रोग-प्रतिरोधी संकर किस्मों का प्रयोग करें। फसल चक्र और गहरी जुताई अपनाएं ताकि अवशेष मिट्टी में दब जाएं।",
    "Corn (Maize) Common Rust": "यदि पुसट्यूल्स (दाने) दिखाई दें तो तुरंत कवकनाशी छिड़कें। प्रतिरोधी किस्में लगाएं।",
    "Corn (Maize) Northern Leaf Blight": "फसल चक्र अपनाएं और फसल के मलबे को साफ करें। यदि रोग गंभीर हो तो फोलियर कवकनाशी छिड़कें।",
    "Corn (Maize) Healthy": "आपका मक्का स्वस्थ है! पर्याप्त नाइट्रोजन और नियमित सिंचाई सुनिश्चित करें।",
    "Grape Black Rot": "बेलों से संक्रमित ममीकृत फलों को हटा दें। फूल आने से लेकर बेरी बनने तक कवकनाशी का छिड़काव करें।",
    "Grape Esca (Black Measles)": "संक्रमित लकड़ी को काटकर जला दें। गीले मौसम में बड़े कट लगाने से बचें।",
    "Grape Leaf Blight (Isariopsis Leaf Spot)": "कैनोपी प्रबंधन द्वारा हवा के संचार में सुधार करें। सुरक्षात्मक कवकनाशी लगाएं।",
    "Grape Healthy": "आपकी अंगूर की बेल स्वस्थ है! नियमित छंटाई और कैनोपी प्रबंधन जारी रखें।",
    "Orange Haunglongbing (Citrus Greening)": "फैलाव रोकने के लिए संक्रमित पेड़ों को हटा दें। एशियाई साइट्रस साइलिड कीड़ों को नियंत्रित करें।",
    "Peach Bacterial Spot": "रोग-प्रतिरोधी किस्में लगाएं। पतझड़ और सुप्तावस्था के दौरान तांबा आधारित जीवाणुनाशकों का प्रयोग करें।",
    "Peach Healthy": "आपका आड़ू का पेड़ स्वस्थ है! नियमित सुप्त स्प्रे और छंटाई जारी रखें।",
    "Pepper, Bell Bacterial Spot": "रोगमुक्त प्रमाणित बीजों और पौधों का प्रयोग करें। कॉपर कवकनाशी लगाएं और ऊपर से पानी देने से बचें।",
    "Pepper, Bell Healthy": "आपकी शिमला मिर्च स्वस्थ है! मिट्टी की नमी और संतुलित उर्वरक देना सुनिश्चित करें।",
    "Potato Early Blight": "फसल चक्र अपनाएं। लक्षण दिखाई देने पर क्लोरोथैलोनिल जैसी कवकनाशी का छिड़काव करें।",
    "Potato Late Blight": "संक्रमित ढेरों और स्वतः उगने वाले पौधों को नष्ट करें। नियमित रूप से सुरक्षात्मक कवकनाशी लगाएं। यह अत्यधिक संक्रामक है!",
    "Potato Healthy": "आपका आलू का पौधा स्वस्थ है! मिट्टी को नम रखें लेकिन जलभराव न होने दें।",
    "Raspberry Healthy": "आपका रास्पबेरी का पौधा स्वस्थ है! हवा के संचार के लिए फसल कटाई के बाद पुरानी शाखाओं की छंटाई करें।",
    "Soybean Healthy": "आपका सोयाबीन का पौधा स्वस्थ है! खरपतवार नियंत्रण बनाए रखें और कीड़ों की निगरानी करें।",
    "Squash Powdery Mildew": "रोग-प्रतिरोधी किस्में लगाएं। सफेद धब्बे दिखने पर नीम का तेल या सल्फर आधारित कवकनाशी लगाएं।",
    "Strawberry Leaf Scorch": "संक्रमित पत्तों को हटा दें। पौधों के बीच उचित दूरी सुनिश्चित करें। उपयुक्त कवकनाशी लगाएं।",
    "Strawberry Healthy": "आपका स्ट्रॉबेरी का पौधा स्वस्थ है! मल्चिंग का उपयोग करके फलों को मिट्टी के संपर्क से दूर रखें।",
    "Tomato Bacterial Spot": "ऊपर से पानी देने से बचें। फसल चक्र अपनाएं। शुरुआत में कॉपर आधारित कवकनाशी लगाएं।",
    "Tomato Early Blight": "हवा के संचार के लिए पौधों को सहारा (स्टेक) दें। मल्चिंग करें ताकि मिट्टी न उछले। कवकनाशी का प्रयोग करें।",
    "Tomato Healthy": "आपका टमाटर का पौधा स्वस्थ है! गहरी सिंचाई और नियमित खाद देना जारी रखें।"
  },
  gu: {
    "Apple Apple Scab": "ખરેલા પાંદડા કાઢી નાખો અને નાશ કરો. સીઝનની શરૂઆતમાં કેપ્ટન અથવા કેમેનકોઝેબ જેવા ફૂગનાશકનો છંટકાવ કરો.",
    "Apple Black Rot": "સૂકી અથવા રોગગ્રસ્ત ડાળીઓ કાપી નાખો. સડેલા ફળો દૂર કરો. યોગ્ય ફૂગનાશક લગાવો.",
    "Apple Cedar Apple Rust": "શક્ય હોય તો નજીકના સીડર ઝાડ દૂર કરો. માયક્લોબ્યુટાનિલ ધરાવતા ફૂગનાશકનો ઉપયોગ કરો.",
    "Apple Healthy": "તમારું સફરજનનું ઝાડ ઘણું સારું છે! સામાન્ય સિંચાઈ અને કાપણી ચાલુ રાખો.",
    "Blueberry Healthy": "તમારો બ્લુબેરીનો છોડ સ્વસ્થ છે! જમીનની એસિડિટી (pH 4.5-5.5) અને નિયમિત પાણી જાળવી રાખો.",
    "Cherry (Including Sour Cherry) Powdery Mildew": "હવાના સંચાર માટે કાપણી કરો. સલ્ફર અથવા પોટેશિયમ બાયકાર્બોનેટ આધારિત ફૂગનાશક લગાવો.",
    "Cherry (Including Sour Cherry) Healthy": "તમારું ચેરીનું ઝાડ સ્વસ્થ છે! પાણી નિકાલની વ્યવસ્થા કરો અને વાર્ષિક કાપણી કરો.",
    "Corn (Maize) Cercospora Leaf Spot Gray Leaf Spot": "રોગ-પ્રતિકારક જાતોનો ઉપયોગ કરો. પાકની ફેરબદલી અને ઊંડી ખેડાણ કરો જેથી પાકના અવશેષો દટાઈ જાય.",
    "Corn (Maize) Common Rust": "જો પાન પર ટપકા દેખાય તો તરત જ ફૂગનાશકનો છંટકાવ કરો. પ્રતિકારક જાતો વાવો.",
    "Corn (Maize) Northern Leaf Blight": "પાકની ફેરબદલી કરો અને પાકના કચરાનો નિકાલ કરો. જો રોગ ગંભીર હોય તો ફૂગનાશકનો છંટકાવ કરો.",
    "Corn (Maize) Healthy": "તમારી મકાઈ સ્વસ્થ છે! પૂરતું નાઇટ્રોજન અને નિયમિત પિયત આપો.",
    "Grape Black Rot": "વેલામાંથી રોગગ્રસ્ત સુકાયેલા ફળો દૂર કરો. ફૂલો આવવાથી લઈને ફળ બેસે ત્યાં સુધી ફૂગનાશકનો છંટકાવ કરો.",
    "Grape Esca (Black Measles)": "રોગગ્રસ્ત લાકડું કાપીને સળગાવી દો. ભીના વાતાવરણમાં ડાળી કાપવાનું ટાળો.",
    "Grape Leaf Blight (Isariopsis Leaf Spot)": "વેલાની કાપણી કરી હવાની અવરજવર વધારો. રક્ષણાત્મક ફૂગનાશક લગાવો.",
    "Grape Healthy": "તમારી દ્રાક્ષની વેલા સ્વસ્થ છે! નિયમિત કાપણી ચાલુ રાખો.",
    "Orange Haunglongbing (Citrus Greening)": "રોગ ફેલાતો અટકાવવા માટે સંક્રમિત વૃક્ષો દૂર કરો. એશિયન સાઇટ્રસ સાઇલિડ જીવાતોને નિયંત્રિત કરો.",
    "Peach Bacterial Spot": "પ્રતિકારક જાતો વાવો. પાન ખરતી વખતે અને સુષુપ્ત અવસ્થા દરમિયાન કોપર આધારિત બેક્ટેરિયાનાશકનો ઉપયોગ કરો.",
    "Peach Healthy": "તમારું આડુનું ઝાડ સ્વસ્થ છે! નિયમિત સુષુપ્ત સ્પ્રે અને કાપણી ચાલુ રાખો.",
    "Pepper, Bell Bacterial Spot": "રોગમુક્ત પ્રમાણિત બીજ અને રોપાનો ઉપયોગ કરો. કોપર ફૂગનાશકનો ઉપયોગ કરો અને ઉપરથી પાણી આપવાનું ટાળો.",
    "Pepper, Bell Healthy": "તમારો શિમલા મરચાનો છોડ સ્વસ્થ છે! જમીનમાં સતત ભેજ અને ખાતર આપવાનું જાળવી રાખો.",
    "Potato Early Blight": "પાકની ફેરબદલી કરો. લક્ષણો દેખાતા જ ક્લોરોથેલોનિલ જેવા ફૂગનાશકનો છંટકાવ કરો.",
    "Potato Late Blight": "રોગગ્રસ્ત કચરો નાશ કરો. નિયમિત રક્ષણાત્મક ફૂગનાશક લગાવો. આ ખૂબ જ ઝડપથી ફેલાતો રોગ છે!",
    "Potato Healthy": "તમારો બટાકાનો છોડ સ્વસ્થ છે! જમીનને ભેજવાળી રાખો પરંતુ પાણી ભરાવા ન દો.",
    "Raspberry Healthy": "તમારો રાસ્પબેરીનો છોડ સ્વસ્થ છે! હવાની અવરજવર માટે લણણી પછી જૂની ડાળીઓ કાપો.",
    "Soybean Healthy": "તમારો સોયાબીનનો છોડ સ્વસ્થ છે! નીંદણ નિયંત્રણ કરો અને જીવાતો પર દેખરેખ રાખો.",
    "Squash Powdery Mildew": "પ્રતિરોધી જાતો વાવો. સફેદ ડાઘ દેખાતા જ લીમડાનું તેલ અથવા સલ્ફર આધારિત ફૂગનાશક લગાવો.",
    "Strawberry Leaf Scorch": "રોગગ્રસ્ત પાંદડા દૂર કરો. છોડ વચ્ચે યોગ્ય અંતર રાખો. યોગ્ય ફૂગનાશક લગાવો.",
    "Strawberry Healthy": "તમારો સ્ટ્રોબેરીનો છોડ સ્વસ્થ છે! મલ્ચિંગનો ઉપયોગ કરી ફળોને જમીનથી દૂર રાખો.",
    "Tomato Bacterial Spot": "ઉપરથી પાણી આપવાનું ટાળો. પાકની ફેરબદલી કરો. શરૂઆતમાં કોપર આધારિત ફૂગનાશક લગાવો.",
    "Tomato Early Blight": "હવાની અવરજવર માટે છોડને ટેકો આપો. મલ્ચિંગ કરો જેથી માટી ઉડે નહીં. ફૂગનાશકનો ઉપયોગ કરો.",
    "Tomato Healthy": "તમારો ટામેટાનો છોડ સ્વસ્થ છે! ઊંડી સિંચાઈ અને નિયમિત ખાતર આપવાનું ચાલુ રાખો."
  }
};

export const WEATHER_TRANSLATIONS = {
  hi: {
    "clear sky": "साफ आसमान",
    "few clouds": "कुछ बादल",
    "scattered clouds": "बिखरे बादल",
    "broken clouds": "टूटे बादल",
    "shower rain": "बौछारें",
    "rain": "बारिश",
    "thunderstorm": "आंधी-तूफान",
    "snow": "बर्फबारी",
    "mist": "धुंध",
    "haze": "कोहरा",
    "smoke": "धुआं",
    "dust": "धूल",
    "fog": "घना कोहरा",
    "sand": "रेत",
    "ash": "राख",
    "squall": "आंधी",
    "tornado": "बवंडर",
    "light rain": "हल्की बारिश",
    "moderate rain": "मध्यम बारिश",
    "heavy intensity rain": "भारी बारिश",
    "very heavy rain": "बहुत भारी बारिश",
    "extreme rain": "अत्यधिक बारिश",
    "overcast clouds": "घने बादल"
  },
  gu: {
    "clear sky": "ચોખ્ખું આકાશ",
    "few clouds": "થોડા વાદળો",
    "scattered clouds": "છૂટાછવાયા વાદળો",
    "broken clouds": "વાદળછાયું આકાશ",
    "shower rain": "ઝાપટાં",
    "rain": "વરસાદ",
    "thunderstorm": "ગાજવીજ સાથે તોફાન",
    "snow": "બરફ વર્ષા",
    "mist": "ધુમ્મસ",
    "haze": "ઝાકળ",
    "smoke": "ધૂમાડો",
    "dust": "ધૂળ",
    "fog": "ગાઢ ધુમ્મસ",
    "sand": "રેતી",
    "ash": "રાખ",
    "squall": "વાવાઝોડું",
    "tornado": "વાવાઝોડું",
    "light rain": "હળવો વરસાદ",
    "moderate rain": "મધ્યમ વરસાદ",
    "heavy intensity rain": "ભારે વરસાદ",
    "very heavy rain": "ખૂબ ભારે વરસાદ",
    "extreme rain": "અતિભારે વરસાદ",
    "overcast clouds": "વાદળછાયું"
  }
};

// Normalize names to match dictionary keys
export function normalizeKey(name) {
  if (!name) return "";
  // Trim spaces and normalize casing
  let clean = name.replace("___", " ").replace("_", " ").trim();
  clean = clean.replace(/\s+/g, ' ');
  
  // Normalize Cherry (including sour cherry) names to title case correctly matching key
  if (clean.toLowerCase().includes("cherry")) {
    if (clean.toLowerCase().includes("powdery")) {
      return "Cherry (Including Sour Cherry) Powdery Mildew";
    }
    if (clean.toLowerCase().includes("healthy")) {
      return "Cherry (Including Sour Cherry) Healthy";
    }
  }
  
  // Normalize Corn (maize) names
  if (clean.toLowerCase().includes("corn")) {
    if (clean.toLowerCase().includes("cercospora")) {
      return "Corn (Maize) Cercospora Leaf Spot Gray Leaf Spot";
    }
    if (clean.toLowerCase().includes("common rust")) {
      return "Corn (Maize) Common Rust";
    }
    if (clean.toLowerCase().includes("northern")) {
      return "Corn (Maize) Northern Leaf Blight";
    }
    if (clean.toLowerCase().includes("healthy")) {
      return "Corn (Maize) Healthy";
    }
  }

  // Normalize Pepper, bell names
  if (clean.toLowerCase().includes("pepper")) {
    if (clean.toLowerCase().includes("bacterial")) {
      return "Pepper, Bell Bacterial Spot";
    }
    if (clean.toLowerCase().includes("healthy")) {
      return "Pepper, Bell Healthy";
    }
  }
  
  // Standard formatting
  return clean.split(' ').map(w => {
    if (w.startsWith("(") && w.endsWith(")")) {
      return "(" + w.slice(1, -1).charAt(0).toUpperCase() + w.slice(2, -1).toLowerCase() + ")";
    }
    return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
  }).join(' ');
}

export function getTranslatedDiseaseName(diseaseName, lang) {
  const normalized = normalizeKey(diseaseName);
  if (lang && DISEASE_TRANSLATIONS[lang] && DISEASE_TRANSLATIONS[lang][normalized]) {
    return DISEASE_TRANSLATIONS[lang][normalized];
  }
  return normalized || diseaseName;
}

export function getTranslatedTip(diseaseName, lang) {
  const normalized = normalizeKey(diseaseName);
  if (lang && TIP_TRANSLATIONS[lang] && TIP_TRANSLATIONS[lang][normalized]) {
    return TIP_TRANSLATIONS[lang][normalized];
  }
  // Standard fallback text translations if tips are not in dictionary
  if (lang === 'hi') {
    if (diseaseName.toLowerCase().includes("healthy")) {
      return "आपका पौधा स्वस्थ लग रहा है! नियमित पानी और देखभाल के साथ अच्छा काम जारी रखें।";
    }
    return "सुनिश्चित करें कि पौधे को पर्याप्त पानी और धूप मिले। लक्षणों की निगरानी करते हुए संभावित प्रसार को रोकने के लिए इसे अलग करने पर विचार करें।";
  }
  if (lang === 'gu') {
    if (diseaseName.toLowerCase().includes("healthy")) {
      return "તમારો છોડ સ્વસ્થ લાગે છે! નિયમિત પાણી અને સંભાળ સાથે સારું કામ ચાલુ રાખો.";
    }
    return "ખાતરી કરો કે છોડને પૂરતું પાણી અને સૂર્યપ્રકાશ મળે. લક્ષણો પર નજર રાખતી વખતે સંભવિત ફેલાવો રોકવા માટે તેને અલગ રાખવાનો વિચાર કરો.";
  }
  return null; // Fallback to raw English tip in component
}

export function getTranslatedWeatherDescription(desc, lang) {
  if (!desc) return "";
  const key = desc.toLowerCase().trim();
  if (lang && WEATHER_TRANSLATIONS[lang] && WEATHER_TRANSLATIONS[lang][key]) {
    return WEATHER_TRANSLATIONS[lang][key];
  }
  return desc;
}
