from flask import Flask, render_template, jsonify
from characters import get_all_characters

app = Flask(__name__)


@app.route('/')
def index():
    return render_template('index.html')


@app.route('/api/characters')
def api_characters():
    """Return all character data as JSON for the game engine."""
    return jsonify(get_all_characters())


if __name__ == '__main__':
    app.run(debug=True, port=5000)

