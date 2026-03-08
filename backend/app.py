from flask import Flask,request,jsonify
import sqlite3
import os
from ml_recommendation import recommend_jobs
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Ensure database path points to backend folder
db_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "database.db")

def db():
    return sqlite3.connect(db_path)

@app.route("/register",methods=["POST"])
def register():

    data = request.json

    conn = db()

    conn.execute(
    "INSERT INTO users(name,email,password,skills) VALUES (?,?,?,?)",
    (data["name"],data["email"],data["password"],data["skills"])
    )

    conn.commit()

    return jsonify({"msg":"registered"})


@app.route("/login",methods=["POST"])
def login():

    data = request.json

    conn = db()

    user = conn.execute(
    "SELECT * FROM users WHERE email=? AND password=?",
    (data["email"],data["password"])
    ).fetchone()

    if user:
        return jsonify({"msg":"success"})

    return jsonify({"msg":"invalid"})


@app.route("/jobs")
def jobs():

    conn = db()

    jobs = conn.execute("SELECT * FROM jobs").fetchall()

    return jsonify(jobs)


@app.route("/recommend",methods=["POST"])
def recommend():

    skills = request.json["skills"]

    conn = db()

    jobs = conn.execute("SELECT * FROM jobs").fetchall()

    result = recommend_jobs(skills,jobs)

    return jsonify(result)


app.run(debug=True)