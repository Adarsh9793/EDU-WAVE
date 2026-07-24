import json
import os
import uuid

from flask import Flask, jsonify, request, send_from_directory
from werkzeug.utils import secure_filename


app = Flask(__name__, static_folder='.', static_url_path='')

UPLOAD_FOLDER = os.path.join(os.getcwd(), 'pdf')
MANIFEST_FILE = os.path.join(os.getcwd(), 'upload_materials.json')
CIRCULARS_FILE = os.path.join(os.getcwd(), 'circulars.json')
PLACEMENT_DATA_FILE = os.path.join(os.getcwd(), 'placement_data.json')
ALLOWED_EXTENSIONS = {'pdf', 'doc', 'docx', 'ppt', 'pptx', 'txt'}

os.makedirs(UPLOAD_FOLDER, exist_ok=True)

def load_manifest():
    if not os.path.exists(MANIFEST_FILE):
        with open(MANIFEST_FILE, 'w', encoding='utf-8') as f:
            json.dump([], f)
        return []
    with open(MANIFEST_FILE, 'r', encoding='utf-8') as f:
        try:
            return json.load(f)
        except json.JSONDecodeError:
            return []

def save_manifest(manifest):
    with open(MANIFEST_FILE, 'w', encoding='utf-8') as f:
        json.dump(manifest, f, indent=2)


def save_uploaded_file(file):
    if file.filename == '':
        raise ValueError('No file selected.')
    if not allowed_file(file.filename):
        raise ValueError('File type not allowed. Allowed: pdf, doc, docx, ppt, pptx, txt.')

    original_name = secure_filename(file.filename)
    stored_name = original_name
    count = 1
    while os.path.exists(os.path.join(UPLOAD_FOLDER, stored_name)):
        name, ext = os.path.splitext(original_name)
        stored_name = f"{name}_{count}{ext}"
        count += 1

    file.save(os.path.join(UPLOAD_FOLDER, stored_name))
    return {
        'originalName': original_name,
        'storedName': stored_name,
    }


def load_circulars():
    if not os.path.exists(CIRCULARS_FILE):
        with open(CIRCULARS_FILE, 'w', encoding='utf-8') as f:
            json.dump([], f)
        return []
    with open(CIRCULARS_FILE, 'r', encoding='utf-8') as f:
        try:
            circulars = json.load(f)
        except json.JSONDecodeError:
            return []

    normalized = []
    for entry in circulars:
        if not isinstance(entry, dict):
            continue
        if not entry.get('id'):
            entry = dict(entry)
            entry['id'] = uuid.uuid4().hex
        normalized.append(entry)

    if len(normalized) != len(circulars):
        save_circulars(normalized)
    return normalized


def save_circulars(circulars):
    with open(CIRCULARS_FILE, 'w', encoding='utf-8') as f:
        json.dump(circulars, f, indent=2)


def load_placement_data():
    if not os.path.exists(PLACEMENT_DATA_FILE):
        with open(PLACEMENT_DATA_FILE, 'w', encoding='utf-8') as f:
            json.dump([], f)
        return []
    with open(PLACEMENT_DATA_FILE, 'r', encoding='utf-8') as f:
        try:
            return json.load(f)
        except json.JSONDecodeError:
            return []


def save_placement_data(placement_data):
    with open(PLACEMENT_DATA_FILE, 'w', encoding='utf-8') as f:
        json.dump(placement_data, f, indent=2)


def add_circular(circular):
    circulars = load_circulars()
    entry = dict(circular)
    entry.setdefault('id', uuid.uuid4().hex)
    circulars.append(entry)
    save_circulars(circulars)
    return entry


def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

# Bot Knowledge Logic
def get_aktu_logic(text: str):
    text = text.lower()
    if "result" in text:
        return "Check your OneView result at: https://erp.aktu.ac.in/WebPages/OneView/OneView.aspx"
    elif ("schedule" in text or "date" in text) and "exam" in text:
        return "The examination schedule is usually posted in the 'Circulars' section of gitm.edu.in"
    elif ("question" in text or "important" in text or "syllabus" in text or "topic" in text) and "exam" in text:
        return "For important exam questions and syllabus details, please refer to your course materials or contact your faculty. You can also check the GITM website for detailed curriculum information."
    elif "exam" in text:
        return "I can help with exam schedules, admit cards, and general exam information. What specifically would you like to know?"
    elif "admit card" in text:
        return "You can download your Admit Card from your AKTU ERP Student Login at: https://akturankers.in › admit_card."
    elif "hostel" in text:
        return "Hostel allotment is handled by your specific college. Please contact the Warden office."
    elif "scholarship" in text:
        return "Students can apply via the UP Saksham Scholarship portal. Ensure your Aadhaar is linked."
    elif "hey " in text or "hello" in text or "hi" in text:
        return "Hello! I'm your AKTU assistant bot. How can I help you today?"
    elif "director name" in text:
        return "Dr. Rishi Asthana is the Director of AKTU."
    elif "Chairman name" in text:
        return "Er. Mahesh Kumar Goel"
    elif "vice chairman name" in text:
        return "Mrs. Neelam Agrawal"
    elif "CEO name" in text:
        return "Samarth Goel"
    elif "GITM erp" in text:
        return "Access your GITM ERP dashboard at: https://erp.gitm.edu.in/"
    elif "GITM website" in text:
        return "Visit the GITM website for more information: https://gitm.edu.in/"
    elif "GITM circulars" in text:
        return "Check the 'Circulars' section on the GITM website for the latest updates: https://gitm.edu.in/circulars"
    elif "GITM courses" in text:
        return "GITM offers various courses. Please visit the 'Academics' section on the GITM website for detailed information: https://gitm.edu.in/academics"
    elif "GITM faculty" in text:
        return "You can find information about GITM faculty in the 'Faculty' section of the GITM website: https://gitm.edu.in/faculty"
    elif "GITM contact" in text:
        return "For GITM contact information, please visit the 'Contact Us' section of the GITM website: https://gitm.edu.in/contact"
    elif "GITM events" in text:
        return "Stay updated on GITM events by checking the 'Events' section on the GITM website: https://gitm.edu.in/events"
    elif "GITM placements" in text:
        return "For information on GITM placements, please visit the 'Placements' section of the GITM website: https://gitm.edu.in/placements"
    elif "GITM library" in text:
        return "The GITM library offers a wide range of resources. For more information, please visit the 'Library' section on the GITM website: https://gitm.edu.in/library"
    elif "GITM sports" in text:
        return "GITM has various sports facilities and activities. For more details, please visit the 'Sports' section on the GITM website: https://gitm.edu.in/sports"
    elif "bca" in text or "b.tech" in text or "b tech" in text or "m.tech" in text or "mba" in text or "bba" in text or "b.pharm" in text or "d.pharm" in text or "m.pharm" in text or "bams" in text:
        return "For syllabi and previous year papers, open the Academic Resources section in the portal and choose your course."
    elif "dean academics" in text or "academics dean" in text:
        return "Dr. Devendra Agrawal."
    elif "gihs principal" in text or "principal gihs" in text:
        return "Prof. (Dr.) Santosh Pandey"
    else:
        return "I'm a specialized AKTU bot. I'm still learning, but you can try asking about results, scholarships, exam questions, or exams!"

# Serve the login page
@app.route('/')
def serve_login():
    return send_from_directory('.', 'index.html')

# Serve the student home section page
@app.route('/home')
def serve_home():
    return send_from_directory('.', 'home.html')

# Serve the faculty dashboard page
@app.route('/home1')
def serve_home1():
    return send_from_directory('.', 'home1.html')

# API Route for chat
@app.route('/chat', methods=['POST'])
def chat_with_bot():
    data = request.get_json()
    message = data.get('message', '')
    bot_reply = get_aktu_logic(message)
    return jsonify({"response": bot_reply})


@app.route('/circulars', methods=['GET'])
def get_circulars():
    return jsonify({'circulars': load_circulars()})


@app.route('/send-circular', methods=['POST'])
def send_circular():
    if request.files:
        payload = request.form.to_dict()
        uploaded_file = request.files.get('file')
    else:
        payload = request.get_json(silent=True) or {}
        uploaded_file = None

    title = (payload.get('title') or '').strip()
    subject = (payload.get('subject') or '').strip()
    message = (payload.get('message') or '').strip()
    circular_date = (payload.get('date') or '').strip()
    priority = (payload.get('priority') or 'Normal').strip()

    if not title or not subject or not message:
        return jsonify({'error': 'Title, subject and message are required.'}), 400

    entry = {
        'title': title,
        'subject': subject,
        'message': message,
        'date': circular_date,
        'priority': priority,
    }

    if uploaded_file and uploaded_file.filename:
        file_info = save_uploaded_file(uploaded_file)
        entry['file'] = file_info

    add_circular(entry)
    return jsonify({'success': True, 'circular': entry})


@app.route('/delete-circular', methods=['DELETE'])
def delete_circular():
    circular_id = (request.args.get('id') or '').strip()
    if not circular_id:
        return jsonify({'error': 'Circular id is required.'}), 400

    circulars = load_circulars()
    updated = [entry for entry in circulars if entry.get('id') != circular_id]
    if len(updated) == len(circulars):
        return jsonify({'error': 'This circular could not be found. It may already have been removed.'}), 404

    save_circulars(updated)
    return jsonify({'success': True})


@app.route('/placement-data', methods=['GET'])
def get_placement_data():
    return jsonify({'placementData': load_placement_data()})


@app.route('/upload-placement-data', methods=['POST'])
def upload_placement_data():
    payload = request.form.to_dict()
    cleaned = {key: (value or '').strip() for key, value in payload.items() if key}
    if not any(cleaned.values()):
        return jsonify({'error': 'Please enter at least one placement detail.'}), 400

    entry = {'id': uuid.uuid4().hex, **cleaned}
    placement_data = load_placement_data()
    placement_data.append(entry)
    save_placement_data(placement_data)
    return jsonify({'success': True, 'placementData': entry})


@app.route('/delete-placement-data', methods=['DELETE'])
def delete_placement_data():
    placement_id = (request.args.get('id') or '').strip()
    if not placement_id:
        return jsonify({'error': 'Placement id is required.'}), 400

    placement_records = load_placement_data()
    updated = [entry for entry in placement_records if entry.get('id') != placement_id]
    if len(updated) == len(placement_records):
        return jsonify({'error': 'This placement record could not be found.'}), 404

    save_placement_data(updated)
    return jsonify({'success': True})


@app.route('/academic-files')
def academic_files():
    mode = (request.args.get('mode', '') or '').strip()
    course = (request.args.get('course', '') or '').strip()
    year = (request.args.get('year', '') or request.args.get('term', '') or '').strip()
    branch = (request.args.get('branch', '') or '').strip()
    manifest = load_manifest()
    files = [
        entry for entry in manifest
        if (not mode or mode.lower() in {'', 'all'} or entry.get('mode') == mode)
        and (not course or entry.get('course') == course)
        and (not year or entry.get('year') == year)
        and (not branch or entry.get('branch') == branch)
    ]
    return jsonify({'files': files})


@app.route('/upload-resource', methods=['POST'])
def upload_resource():
    if 'file' not in request.files:
        return jsonify({'error': 'No file part in the request.'}), 400

    file = request.files['file']
    mode = request.form.get('mode', '')
    course = request.form.get('course', '')
    year = request.form.get('year', '')
    branch = request.form.get('branch', '')
    subject = request.form.get('subject', '')
    title = request.form.get('title', '')
    description = request.form.get('description', '')
    institution = request.form.get('institution', '')

    if file.filename == '':
        return jsonify({'error': 'No file selected.'}), 400
    if not all([mode, course, year, branch]):
        return jsonify({'error': 'Missing academic metadata.'}), 400

    try:
        file_info = save_uploaded_file(file)
    except ValueError as exc:
        return jsonify({'error': str(exc)}), 400

    manifest = load_manifest()
    entry = {
        'originalName': file_info['originalName'],
        'storedName': file_info['storedName'],
        'mode': mode,
        'course': course,
        'year': year,
        'branch': branch,
        'subject': subject,
        'title': title,
        'description': description,
        'institution': institution,
    }
    manifest.append(entry)
    save_manifest(manifest)

    return jsonify({'success': True, 'file': entry})


@app.route('/delete-resource', methods=['DELETE'])
def delete_resource():
    stored_name = request.args.get('storedName', '')
    if not stored_name:
        return jsonify({'error': 'storedName query parameter is required.'}), 400

    manifest = load_manifest()
    filtered = [entry for entry in manifest if entry['storedName'] != stored_name]
    if len(filtered) == len(manifest):
        return jsonify({'error': 'File not found.'}), 404

    file_path = os.path.join(UPLOAD_FOLDER, stored_name)
    if os.path.exists(file_path):
        os.remove(file_path)

    save_manifest(filtered)
    return jsonify({'success': True})


@app.errorhandler(Exception)
def handle_unexpected_error(error):
    response = jsonify({'error': str(error)})
    response.status_code = 500
    return response

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=8000, debug=True)
   