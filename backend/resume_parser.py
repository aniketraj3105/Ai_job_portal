from pdfminer.high_level import extract_text

skills_db = [
"python","java","html","css","javascript","react",
"django","flask","aws","docker","linux",
"machine learning","pandas","sql"
]

def extract_skills(file_path):

    text = extract_text(file_path).lower()

    detected = []

    for skill in skills_db:

        if skill in text:
            detected.append(skill)

    return detected