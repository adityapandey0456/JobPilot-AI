from agents.job_finder_agent import find_jobs

from agents.job_match_agent import match_job_ai

from agents.email_agent import generate_email_ai

from agents.gmail_agent import send_job_email

from agents.tracker_agent import save_application


def auto_apply_ai(candidate):


    jobs = find_jobs()


    report = {

        "jobs_found": len(jobs),

        "applied": 0,

        "skipped": 0,

        "applications": []

    }



    for job in jobs:


        match = match_job_ai(

            candidate,

            job["description"]

        )



        if match["match_score"] >= 70:


            email = generate_email_ai(

                candidate,

                job

            )



            send_result = send_job_email(

                to_email="testhr@gmail.com",

                subject=
                f"Application for {job['title']}",

                body=email

            )
            save_application(
    {

        "company":
        job["company"],

        "role":
        job["title"],

        "location":
        job["location"],

        "matchScore":
        match["match_score"],

        "status":
        "APPLIED",

        "gmailId":
        send_result["id"]

    }
)



            report["applied"] += 1



            report["applications"].append(

                {

                "company":
                job["company"],

                "role":
                job["title"],

                "score":
                match["match_score"],

                "status":
                "APPLIED",

                "gmail_id":
                send_result["id"]

                }

            )


        else:


            report["skipped"] += 1



    return report