import json

from agents.ai_manager import ask_ai







def rank_jobs_ai(

        resume_analysis,

        jobs

):


    # ==================================
    # REMOVE DUPLICATE JOBS BEFORE AI
    # ==================================

    unique_jobs = []

    seen = set()



    for job in jobs:


        key = (

            str(
                job.get(
                    "company",
                    ""
                )
            ).lower(),


            str(
                job.get(
                    "title",
                    ""
                )
            ).lower()

        )



        if key not in seen:


            seen.add(
                key
            )


            unique_jobs.append(
                job
            )








    # ==================================
    # AI PROMPT
    # ==================================


    prompt=f"""

You are a senior AI recruiter and ATS engine.

Your job is to match candidates with jobs realistically.



====================
CANDIDATE
====================

{resume_analysis}



====================
JOBS
====================

{unique_jobs}




Evaluate using:

1. Skills Match (40)
- Languages
- Frameworks
- Database
- Cloud
- AI tools


2. Project Match (25)
- Similar projects
- APIs
- Deployment
- Real experience


3. Experience Match (25)

Entry level candidates MATCH:

- Fresher
- Intern
- Junior Developer
- Associate Engineer
- Software Engineer I


Entry level candidates DO NOT MATCH:

- Senior
- Staff
- Lead
- Architect
- Manager



4. Domain Match (10)




Decision:

score >=65:
APPLY


45-64:
MAYBE


below 45:
SKIP






IMPORTANT:

- Do NOT keyword match blindly.
- Experience level is mandatory.
- Reject senior jobs for freshers.
- Prefer realistic hiring decisions.
- Return each company + job only once.



Return ONLY valid JSON.
No markdown.


FORMAT:


[

{{

"company":"",

"title":"",

"location":"",

"match":{{

"match_score":80,

"decision":"APPLY",

"reason":"",

"matched_skills":[],

"missing_skills":[]

}}

}}

]


"""






    # ==================================
    # AI CALL THROUGH MANAGER
    # ==================================


    text = ask_ai(

        prompt

    )





    text = str(text).strip()



    text = text.replace(

        "```json",

        ""

    ).replace(

        "```",

        ""

    ).strip()









    try:


        result = json.loads(

            text

        )







        # ==============================
        # REMOVE DUPLICATE AI RESULTS
        # ==============================


        final = []

        used = set()





        for job in result:



            key = (

                job.get(

                    "company",

                    ""

                ).lower(),



                job.get(

                    "title",

                    ""

                ).lower()

            )





            if key not in used:


                used.add(

                    key

                )


                final.append(

                    job

                )







        return final








    except Exception as e:




        return [

            {

                "company":

                "AI_ERROR",



                "title":

                "Parsing Failed",



                "location":

                "",



                "match":{


                    "match_score":

                    0,



                    "decision":

                    "SKIP",



                    "reason":

                    str(e),



                    "matched_skills":

                    [],



                    "missing_skills":

                    []

                }

            }

        ]