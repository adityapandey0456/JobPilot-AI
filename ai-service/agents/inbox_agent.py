import os
import json

from dotenv import load_dotenv

from google.oauth2.credentials import Credentials

from googleapiclient.discovery import build

from agents.ai_manager import ask_ai



load_dotenv()








# =====================================
# AI BATCH EMAIL CLASSIFIER
# =====================================


def classify_replies(emails):


    if len(emails) == 0:


        return []





    prompt = f"""

You are an AI HR email classifier.

Classify recruiter/job related emails.



Rules:

Interview invitation:
INTERVIEW


Rejection email:
REJECTED


Application received / reviewing:
WAITING


Everything else:
OTHER




Emails:

{emails}




Return ONLY valid JSON.

No markdown.


Format:

[

{{

"gmail_id":"",

"status":"INTERVIEW"

}}

]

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


        data = json.loads(

            cleaned

        )





        if isinstance(

            data,

            list

        ):


            return data





        return []








    except Exception as e:



        print(

            "AI CLASSIFY ERROR:",

            e

        )



        return []














# =====================================
# READ GMAIL + CLASSIFY
# =====================================




def read_hr_replies():




    creds = Credentials(


        None,


        refresh_token=os.getenv(

            "GMAIL_REFRESH_TOKEN"

        ),



        token_uri=

        "https://oauth2.googleapis.com/token",



        client_id=os.getenv(

            "GOOGLE_CLIENT_ID"

        ),



        client_secret=os.getenv(

            "GOOGLE_CLIENT_SECRET"

        )



    )








    service = build(


        "gmail",


        "v1",


        credentials=creds



    )










    result = service.users().messages().list(


        userId="me",


        q="newer_than:30d",


        maxResults=10


    ).execute()










    messages = result.get(


        "messages",


        []


    )









    emails = []









    for msg in messages:




        mail = service.users().messages().get(


            userId="me",


            id=msg["id"]



        ).execute()







        headers = mail.get(


            "payload",


            {}

        ).get(


            "headers",


            []


        )









        subject = ""


        sender = ""










        for h in headers:




            if h.get("name") == "Subject":


                subject = h.get(

                    "value",

                    ""

                )







            if h.get("name") == "From":


                sender = h.get(

                    "value",

                    ""

                )










        emails.append({



            "gmail_id":

            msg["id"],



            "from":

            sender,



            "subject":

            subject,



            "message":

            mail.get(

                "snippet",

                ""

            )



        })













    # =================================
    # ONLY ONE AI CALL HERE
    # =================================



    classified = classify_replies(

        emails

    )










    # AI ERROR SAFETY


    status_map = {}






    if isinstance(

        classified,

        list

    ):





        for item in classified:




            if isinstance(

                item,

                dict

            ):



                status_map[

                    item.get(

                        "gmail_id"

                    )

                ] = item.get(

                    "status",

                    "OTHER"

                )













    final = []








    for email in emails:




        email["status"] = status_map.get(


            email["gmail_id"],


            "OTHER"



        )






        final.append(

            email

        )










    return final