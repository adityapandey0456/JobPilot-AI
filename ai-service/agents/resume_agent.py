import json

from agents.ai_manager import ask_ai






def analyze_resume_ai(resume_text):



    prompt=f"""

You are an expert technical recruiter AI and ATS resume analyzer.


Analyze the given resume carefully.


Extract:
- Candidate information
- Technical skills
- Projects
- Experience level
- Suitable job roles
- Missing skills
- Resume quality score



Resume:

{resume_text}





Rules:

1. Return ONLY valid JSON.
2. No markdown.
3. No explanation.
4. Resume score should be realistic.
5. Score based on:
   - Skills
   - Projects
   - Experience
   - ATS quality




JSON FORMAT:


{{

"name":"",

"profile_summary":"",

"skills":{{

"frontend":[],

"backend":[],

"database":[],

"cloud":[],

"ai_ml":[]

}},


"projects":[

{{

"name":"",

"description":"",

"tech_stack":[]

}}

],


"experience_level":"",


"recommended_jobs":[

],


"missing_skills":[

],


"resume_score":0


}}


"""



    # AI MANAGER CALL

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


            "name":"",

            "profile_summary":"Parsing failed",

            "skills":{

                "frontend":[],

                "backend":[],

                "database":[],

                "cloud":[],

                "ai_ml":[]

            },

            "projects":[],

            "experience_level":"",

            "recommended_jobs":[],

            "missing_skills":[],

            "resume_score":0,

            "error":str(e)

        }