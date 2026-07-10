from langchain_google_genai import ChatGoogleGenerativeAI

from dotenv import load_dotenv

from diskcache import Cache

import time

import hashlib

import json





# ===============================
# ENV LOAD
# ===============================

load_dotenv()







# ===============================
# CACHE SETUP
# ===============================


cache = Cache(

    "ai_cache"

)








# ===============================
# GEMINI MODEL
# ===============================


llm = ChatGoogleGenerativeAI(


    model="gemini-3.1-flash-lite",


    temperature=0


)









# ===============================
# CREATE CACHE KEY
# ===============================


def create_key(prompt):


    return hashlib.md5(

        prompt.encode(

            "utf-8"

        )

    ).hexdigest()












# ===============================
# NORMALIZE AI RESPONSE
# ===============================


def clean_response(content):



    # Gemini 3.x format

    if isinstance(content, list):


        text = ""



        for item in content:



            if isinstance(item, dict):


                text += item.get(

                    "text",

                    ""

                )



        return text.strip()








    # normal Gemini response


    return str(

        content

    ).strip()














# ===============================
# AI MANAGER
# ===============================



def ask_ai(prompt):



    key = create_key(

        prompt

    )







    # ---------------------------
    # CACHE CHECK
    # ---------------------------


    if key in cache:



        print(

            "AI CACHE HIT ✅"

        )



        return cache[key]










    print(

        "AI GEMINI CALL 🤖"

    )









    # ---------------------------
    # GEMINI CALL + RETRY
    # ---------------------------



    for attempt in range(3):



        try:




            response = llm.invoke(

                prompt

            )








            result = clean_response(

                response.content

            )








            # Empty protection


            if not result:



                result = json.dumps({

                    "error":

                    "Empty AI response"

                })









            # save cache


            cache[key] = result







            return result











        except Exception as e:





            error = str(e)





            print(

                "AI ERROR:",

                error

            )










            # quota handling


            if "429" in error or "RESOURCE_EXHAUSTED" in error:




                return json.dumps({

                    "error":

                    "AI quota limit reached"

                })









            # retry


            if attempt < 2:



                print(

                    "Retrying AI..."

                )



                time.sleep(

                    2

                )











    return json.dumps({


        "error":

        "AI failed after retries"


    })