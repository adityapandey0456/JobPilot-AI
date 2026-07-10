import json

from agents.ai_manager import ask_ai







def match_job_ai(
        resume_analysis,
        job_description
):


    prompt=f"""

You are an expert AI recruiter and ATS matching engine.


Compare candidate profile with the given job description.



====================
CANDIDATE PROFILE
====================

{resume_analysis}



====================
JOB DESCRIPTION
====================

{job_description}




Score the match out of 100.



SCORING RULES:


Technical Skills:
40 points


Project Relevance:
25 points


Experience Level:
25 points


Domain Match:
10 points





Decision Rules:


score >= 65:
APPLY


score < 65:
SKIP





IMPORTANT:

- Do not match only keywords.
- Check actual skills.
- Check projects.
- Check experience level.
- Penalize missing required skills.
- Reject senior roles for fresher candidates.



Return ONLY valid JSON.
No markdown.



FORMAT:


{{

"match_score":0,


"decision":"APPLY or SKIP",


"matched_skills":[

],


"missing_skills":[

],


"reason":"",


"improvement_suggestions":[

]


}}

"""





    response = ask_ai(

        prompt

    )





    cleaned = (

        str(response)

        .replace(
            "```json",
            ""
        )

        .replace(
            "```",
            ""
        )

        .strip()

    )








    try:


        return json.loads(

            cleaned

        )






    except Exception as e:


        return {


            "match_score":0,


            "decision":"SKIP",


            "matched_skills":[

            ],


            "missing_skills":[

            ],


            "reason":

            "AI response parsing failed",


            "improvement_suggestions":[

            ],


            "error":

            str(e)


        }