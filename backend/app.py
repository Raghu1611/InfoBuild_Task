from flask import Flask, jsonify, request
from flask_cors import CORS
import time

app = Flask(__name__)
CORS(app)

# In-memory data store for Tasks
tasks = [
    {
        "id": 1,
        "title": "Complete Internship Assignment",
        "description": "Build a React Native app with a Flask backend to demonstrate full-stack fundamentals.",
        "status": "In Progress",
        "created_at": "2023-10-27"
    },
    {
        "id": 2,
        "title": "Review React Native Docs",
        "description": "Read up on React Navigation and Hooks to ensure best practices.",
        "status": "Pending",
        "created_at": "2023-10-28"
    },
    {
        "id": 3,
        "title": "Setup Git Repository",
        "description": "Initialize repo, add .gitignore, and make initial commit.",
        "status": "Done",
        "created_at": "2023-10-26"
    }
]

next_id = 4

@app.route('/items', methods=['GET'])
def get_tasks():
    # Simulate network delay for realism
    time.sleep(0.5)
    return jsonify(tasks)

@app.route('/items/<int:task_id>', methods=['GET'])
def get_task_detail(task_id):
    time.sleep(0.5)
    task = next((t for t in tasks if t["id"] == task_id), None)
    if task:
        return jsonify(task)
    return jsonify({"error": "Task not found"}), 404

@app.route('/items', methods=['POST'])
def create_task():
    global next_id
    time.sleep(1)
    
    data = request.json
    if not data or not data.get('title') or not data.get('description'):
        return jsonify({"error": "Title and description are required"}), 400
        
    new_task = {
        "id": next_id,
        "title": data['title'],
        "description": data['description'],
        "status": "Pending",
        "created_at": time.strftime("%Y-%m-%d")
    }
    
    tasks.insert(0, new_task)
    next_id += 1
    
    return jsonify(new_task), 201

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
