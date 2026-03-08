import sqlite3

conn = sqlite3.connect("database.db")
cursor = conn.cursor()

sample_jobs = [
    ("Python Developer", "Tech Corp", "Python, Django, REST API", "Build backend services using Python and Django"),
    ("React Developer", "Web Solutions", "React, JavaScript, CSS", "Create interactive web applications with React"),
    ("Full Stack Developer", "StartupXYZ", "Node.js, React, MongoDB", "Develop full stack applications"),
    ("Data Scientist", "AI Innovations", "Python, Machine Learning, TensorFlow", "Build ML models and AI solutions"),
    ("DevOps Engineer", "Cloud Systems", "Docker, Kubernetes, AWS", "Manage cloud infrastructure and deployment"),
]

for job in sample_jobs:
    cursor.execute(
        "INSERT INTO jobs(title, company, skills, description) VALUES (?, ?, ?, ?)",
        job
    )

conn.commit()
print(f"Added {len(sample_jobs)} sample jobs")
conn.close()
