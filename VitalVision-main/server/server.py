from flask import Flask, request, jsonify
from flask_cors import CORS
import re
from datetime import datetime

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}})

# Configure Flask for production
app.config['PROPAGATE_EXCEPTIONS'] = True
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max-limit
app.config['THREADS_PER_PAGE'] = 2

# Simplified symptom database
SYMPTOMS_DATA = {
    'fever': {'risk': 'high', 'conditions': ['Flu', 'Infection']},
    'cough': {'risk': 'medium', 'conditions': ['Cold', 'Flu']},
    'headache': {'risk': 'medium', 'conditions': ['Migraine', 'Stress']},
    'fatigue': {'risk': 'medium', 'conditions': ['Flu', 'Anemia']},
    'shortness of breath': {'risk': 'high', 'conditions': ['Asthma', 'Anxiety']},
}

def extract_symptoms(message):
    """Extract symptoms from the message"""
    symptoms = []
    message_lower = message.lower()

    for symptom in SYMPTOMS_DATA.keys():
        if symptom in message_lower:
            symptoms.append(symptom)

    return symptoms

def calculate_risk(symptoms):
    """Calculate risk based on symptoms"""
    if not symptoms:
        return "Low", 0, 0.0

    risk_scores = {'low': 1, 'medium': 2, 'high': 3}
    total_score = sum(risk_scores[SYMPTOMS_DATA[s]['risk']] for s in symptoms)
    max_possible_score = len(symptoms) * 3

    # Convert to float to ensure JSON serialization
    risk_percentage = float((total_score / max_possible_score) * 100)

    if risk_percentage >= 70:
        return "High", int(total_score), risk_percentage
    elif risk_percentage >= 40:
        return "Medium", int(total_score), risk_percentage
    else:
        return "Low", int(total_score), risk_percentage

def get_possible_conditions(symptoms):
    """Get possible conditions based on symptoms"""
    conditions = set()
    for symptom in symptoms:
        conditions.update(SYMPTOMS_DATA[symptom]['conditions'])
    return list(conditions)

@app.route('/analyze', methods=['POST'])
def analyze():
    try:
        message = request.json.get('message', '')
        if not message:
            return jsonify({
                'error': 'No message provided',
                'bot_response': 'Please provide a message with your symptoms.'
            }), 400

        # Extract symptoms
        symptoms = extract_symptoms(message)
        if not symptoms:
            return jsonify({
                'error': 'No symptoms detected',
                'bot_response': 'Could not detect any symptoms. Please describe your symptoms clearly.'
            }), 400

        # Calculate risk
        risk_label, risk_score, risk_percentage = calculate_risk(symptoms)

        # Get possible conditions
        conditions = get_possible_conditions(symptoms)

        # Generate response
        if risk_label == "High":
            response = f"Your symptoms ({', '.join(symptoms)}) indicate a high risk level. Please seek immediate medical attention."
        elif risk_label == "Medium":
            response = f"Your symptoms ({', '.join(symptoms)}) suggest moderate concern. Consider consulting a healthcare provider."
        else:
            response = f"Your symptoms ({', '.join(symptoms)}) appear to be mild. Monitor your condition and rest."

        if conditions:
            response += f" Possible conditions include: {', '.join(conditions)}."

        analysis = {
            'bot_response': response,
            'symptoms': symptoms,
            'risk_label': risk_label,
            'risk_score': risk_score,
            'risk_percentage': round(risk_percentage, 1),
            'possible_conditions': conditions,
            'timestamp': datetime.now().isoformat()
        }

        return jsonify(analysis)

    except Exception as e:
        print(f"Error in analyze endpoint: {str(e)}")  # Server-side logging
        return jsonify({
            'error': str(e),
            'bot_response': 'An error occurred while processing your request.'
        }), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, threaded=True, processes=1)