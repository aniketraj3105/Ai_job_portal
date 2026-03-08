jobs_data = {

"Frontend Developer":["html","css","javascript","react"],

"Backend Developer":["python","django","api"],

"Cloud Engineer":["aws","linux","docker"],

"Data Scientist":["python","machine learning","pandas"]

}

def match_jobs(skills):

    results = []

    for job,req in jobs_data.items():

        match = set(skills) & set(req)

        score = len(match)/len(req)

        results.append((job,score))

    return sorted(results,key=lambda x:x[1],reverse=True)