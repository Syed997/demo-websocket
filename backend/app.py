from flask import Flask
from flask_socketio import SocketIO, send
from flask_cors import CORS

app = Flask(__name__)
app.config['SECRET_KEY'] = 'secret!'
CORS(app)
socketio = SocketIO(app, cors_allowed_origins="*")

@socketio.on('message')
def handle_message(msg):
    print(f"Received message: {msg}")
    send("hello")

if __name__ == '__main__':
    socketio.run(app, host='0.0.0.0', port=5000, debug=True)
