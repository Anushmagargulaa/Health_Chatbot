// Chatbox and input elements
const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");

// Responses based on user queries
const responses = {
    "hello": "Hello! How can I assist you with your health-related queries today?", 
    "i am having common cold  what should i do?":"I am so sorry to listen that. How can I assist you?",
    "symptoms of common cold": "Runny nose, sneezing, sore throat, mild fever, and fatigue.",
  "prevention of common cold": "Wash hands frequently, avoid touching your face, and maintain a healthy diet.",
  "medicine for common cold": "Over-the-counter antihistamines, decongestants, or paracetamol for fever.",
  "precautions for common cold": "Rest, stay hydrated, and avoid contact with others to prevent spread.",

"i am having flu what should i do?":"I am so sorry to listen that. How can I assist you?",
  "symptoms of flu": "Fever, chills, cough, sore throat, muscle aches, and fatigue.",
  "prevention of flu": "Get vaccinated annually, maintain good hygiene, and avoid crowded places during flu season.",
  "medicine for flu": "Antiviral medications like oseltamivir; paracetamol for fever.",
  "precautions for flu": "Stay isolated during infection and wear a mask if coughing or sneezing.",


  "i am having fever what should i do?":"I am so sorry to listen that. How can I assist you?",
  "symptoms of fever": "High temperature, chills, sweating, headache, and body ache.",
  "prevention of fever": "Avoid exposure to infections and keep your surroundings clean.",
  "medicine for fever": "Paracetamol or ibuprofen to lower the fever.",
  "precautions for fever": "Stay hydrated, avoid physical exertion, and monitor temperature.",

  "i am having sore throat what should i do?":"I am so sorry to listen that. How can I assist you?",
  "symptoms of sore throat": "Pain, dryness, or irritation in the throat, difficulty swallowing.",
  "prevention of sore throat": "Avoid sharing utensils, maintain oral hygiene, and drink warm liquids.",
  "medicine for sore throat": "Lozenges, warm saltwater gargle, and pain relievers like ibuprofen.",
  "precautions for sore throat": "Avoid smoking and spicy foods that may irritate the throat.",


"i am having stomach ache what should i do?":"I am so sorry to listen that. How can I assist you?",
  "symptoms of stomach ache": "Abdominal pain, bloating, nausea, or diarrhea.",
  "prevention of stomach ache": "Wash hands before eating, avoid undercooked food, and drink clean water.",
  "medicine for stomach ache": "Antacids for indigestion or oral rehydration salts for dehydration.",
  "precautions for stomach ache": "Eat small, frequent meals and avoid heavy, greasy foods.",


"i am having headache what should i do?":"I am so sorry to listen that. How can I assist you?",
  "symptoms of headache": "Pain in the head, pressure, or sensitivity to light and sound.",
  "prevention of headache": "Get adequate sleep, avoid stress, and stay hydrated.",
  "medicine for headache": "Paracetamol or ibuprofen for relief.",
  "precautions for headache": "Limit caffeine intake and avoid staring at screens for extended periods.",


  "i am having diabetes what should i do?":"I am so sorry to listen that. How can I assist you?",
  "symptoms of diabetes": "Increased thirst, frequent urination, fatigue, and weight loss.",
  "prevention of diabetes": "Maintain a healthy diet, exercise regularly, and monitor blood sugar levels.",
  "medicine for diabetes": "Insulin injections or oral medications like metformin (as prescribed by a doctor).",
  "precautions for diabetes": "Regularly check blood sugar levels and avoid high-sugar foods.",



  "i am having hypertension what should i do?":"I am so sorry to listen that. How can I assist you?",
  "symptoms of hypertension": "Headaches, dizziness, shortness of breath, and chest pain in severe cases.",
  "prevention of hypertension": "Reduce salt intake, exercise, and avoid smoking.",
  "medicine for hypertension": "Antihypertensives like amlodipine or losartan (as prescribed by a doctor).",
  "precautions for hypertension": "Monitor blood pressure regularly and avoid stress.",

  "i am having skin allergies what should i do?":"I am so sorry to listen that. How can I assist you?",
  "symptoms of skin allergies": "Redness, itching, rashes, or swelling of the skin.",
  "prevention of skin allergies": "Avoid known allergens like dust, pollen, or certain chemicals.",
  "medicine for skin allergies": "Antihistamines or hydrocortisone creams.",
  "precautions for skin allergies": "Wear protective clothing and avoid scratching the affected area.",



"i am having food poisoning what should i do?":"I am so sorry to listen that. How can I assist you?",
  "symptoms of food poisoning": "Nausea, vomiting, diarrhea, abdominal cramps, and fever.",
  "prevention of food poisoning": "Eat properly cooked food, store food correctly, and avoid contaminated water.",
  "medicine for food poisoning": "Oral rehydration salts for dehydration or antibiotics for bacterial infections (doctor-prescribed).",
  "precautions for food poisoning": "Avoid solid foods until symptoms improve and stay hydrated.",
    "bye": "Goodbye! Stay healthy and take care. Thank you for having my assistance",
};

// Function to send a message
function sendMessage() {
    const message = userInput.value.trim().toLowerCase();
    if (message === "") return;

    // Display user message
    displayMessage(message, "user-message");

    // Generate bot response
    const botResponse = responses[message] || "I'm sorry, I don't have information on that. Please consult a healthcare professional.";
    setTimeout(() => {
        displayMessage(botResponse, "bot-message");
    }, 500);

    // Clear input
    userInput.value = "";
    userInput.focus();
}

// Function to display messages
function displayMessage(message, className) {
    const messageDiv = document.createElement("div");
    messageDiv.className = className;
    messageDiv.innerHTML = `<p>${message}</p>`;
    chatBox.appendChild(messageDiv);

    // Scroll to bottom
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Trigger sendMessage on Enter key
userInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        sendMessage();
    }
});
