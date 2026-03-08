from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

def recommend_jobs(user_skills, jobs):

    job_text = [job[3] for job in jobs]

    data = [user_skills] + job_text

    vectorizer = TfidfVectorizer()

    vectors = vectorizer.fit_transform(data)

    similarity = cosine_similarity(vectors[0:1], vectors[1:])

    scores = similarity[0]

    ranked = sorted(
        zip(jobs, scores),
        key=lambda x: x[1],
        reverse=True
    )

    return ranked