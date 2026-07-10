from agents.ai_manager import ask_ai






def generate_email_ai(
        candidate,
        job
):


    prompt=f"""

You are an expert professional job application assistant.

Create a personalized job application email.



====================
CANDIDATE PROFILE
====================

{candidate}



====================
JOB DETAILS
====================

{job}



Rules:

- Keep email short and professional.
- Personalize based on candidate skills.
- Mention relevant projects if useful.
- Do not add fake experience.
- Sound like a real applicant.
- Avoid generic templates.




Return exactly in this format:


Subject:
<email subject>


Email:
<email body>


"""





    response = ask_ai(

        prompt

    )





    return response