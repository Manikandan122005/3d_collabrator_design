from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
from flask_socketio import SocketIO, emit
import mysql.connector
from datetime import datetime

app = Flask(__name__, static_folder='../frontend')
app.config['SECRET_KEY'] = 'design-secret-2024'
CORS(app)
socketio = SocketIO(app, cors_allowed_origins="*")

# Database configuration
DB_CONFIG = {
    'host': 'localhost',
    'user': 'root',
    'password': 'root123',
    'port': 3307,
    'database': 'interior_design_db'
}

def get_db_connection():
    try:
        conn = mysql.connector.connect(**DB_CONFIG)
        return conn
    except mysql.connector.Error as err:
        print(f"Database error: {err}")
        return None

def init_database():
    try:
        # Connect without database first
        config = DB_CONFIG.copy()
        if 'database' in config:
            config.pop('database')
        
        conn = mysql.connector.connect(**config)
        cursor = conn.cursor()
        
        # Create database
        cursor.execute("CREATE DATABASE IF NOT EXISTS interior_design_db")
        cursor.execute("USE interior_design_db")
        
        # Create tables
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(100) NOT NULL,
                email VARCHAR(100) UNIQUE NOT NULL,
                password VARCHAR(255) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        """)
        
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS projects (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_id INT NOT NULL,
                project_name VARCHAR(100) DEFAULT 'My Project',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id)
            )
        """)
        
        conn.commit()
        cursor.close()
        conn.close()
        
        print("✅ Database initialized!")
        return True
    except Exception as e:
        print(f"❌ Database init error: {e}")
        return False

# API Routes
@app.route('/')
def index():
    return send_from_directory(app.static_folder, 'index.html')

@app.route('/<path:path>')
def static_files(path):
    return send_from_directory(app.static_folder, path)

@app.route('/api/test')
def test():
    return jsonify({
        'success': True,
        'message': 'Backend is running!',
        'time': datetime.now().isoformat()
    })

@app.route('/api/db-test')
def db_test():
    conn = get_db_connection()
    if conn:
        cursor = conn.cursor()
        cursor.execute("SELECT VERSION()")
        version = cursor.fetchone()[0]
        cursor.close()
        conn.close()
        return jsonify({
            'success': True,
            'message': f'MySQL {version} connected!'
        })
    return jsonify({'success': False, 'error': 'Cannot connect to MySQL'})

@app.route('/api/register', methods=['POST'])
def register():
    try:
        data = request.json
        name = data['name']
        email = data['email']
        password = data['password']
        
        conn = get_db_connection()
        cursor = conn.cursor()
        
        # Check if email exists
        cursor.execute("SELECT id FROM users WHERE email = %s", (email,))
        if cursor.fetchone():
            return jsonify({'success': False, 'message': 'Email already exists'})
        
        # Insert user
        cursor.execute(
            "INSERT INTO users (name, email, password) VALUES (%s, %s, %s)",
            (name, email, password)
        )
        user_id = cursor.lastrowid
        
        # Create project
        cursor.execute(
            "INSERT INTO projects (user_id, project_name) VALUES (%s, %s)",
            (user_id, f"{name}'s Project")
        )
        
        conn.commit()
        cursor.close()
        conn.close()
        
        return jsonify({
            'success': True,
            'message': 'Registration successful!',
            'user': {'id': user_id, 'name': name, 'email': email}
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)})

@app.route('/api/login', methods=['POST'])
def login():
    try:
        data = request.json
        email = data['email']
        password = data['password']
        
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)
        
        cursor.execute(
            "SELECT id, name, email FROM users WHERE email = %s AND password = %s",
            (email, password)
        )
        user = cursor.fetchone()
        
        cursor.close()
        conn.close()
        
        if user:
            return jsonify({
                'success': True,
                'message': 'Login successful!',
                'user': user
            })
        return jsonify({'success': False, 'message': 'Invalid email or password'})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)})

# WebSocket
@socketio.on('connect')
def connect():
    print('Client connected')
    emit('connected', {'message': 'Welcome!'})

@socketio.on('disconnect')
def disconnect():
    print('Client disconnected')

if __name__ == '__main__':
    print("=" * 50)
    print("🚀 AR Interior Design Backend")
    print("=" * 50)
    
    if init_database():
        print("✅ Database ready")
        print("🌐 Server: http://localhost:5000")
        print("=" * 50)
        socketio.run(app, debug=True, port=5000, allow_unsafe_werkzeug=True)
    else:
        print("❌ Database initialization failed")