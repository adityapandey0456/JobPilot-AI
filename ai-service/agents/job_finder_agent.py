import requests




def find_jobs(
    role="junior software developer"
):


    url = "https://remotive.com/api/remote-jobs"



    params = {

        "search":

        role

    }



    response = requests.get(

        url,

        params=params,

        timeout=10

    )



    data = response.json()



    jobs = []




    for job in data.get("jobs", [])[:30]:



        title = (

            job.get("title")

            or ""

        )


        description = (

            job.get("description")

            or ""

        )





        # avoid senior roles


        blocked = [

            "senior",

            "staff",

            "lead",

            "principal",

            "manager",

            "director"

        ]




        if any(

            word in title.lower()

            for word in blocked

        ):


            continue






        jobs.append({

            "company":

            job.get("company_name"),


            "title":

            title,


            "location":

            job.get("candidate_required_location"),


            "description":

            description[:1500],


            "url":

            job.get("url")


        })







    return jobs