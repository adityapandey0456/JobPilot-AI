from fastapi import FastAPI

from pydantic import BaseModel



# ================================
# Agents Imports
# ================================


from agents.resume_agent import analyze_resume_ai

from agents.job_match_agent import match_job_ai

from agents.job_finder_agent import find_jobs

from agents.job_pipeline_agent import rank_jobs_ai

from agents.email_agent import generate_email_ai

from agents.gmail_agent import send_job_email

from agents.google_auth import (
    create_auth_url,
    get_token_from_code
)

from agents.auto_apply_agent import auto_apply_ai

from agents.inbox_agent import read_hr_replies


from agents.career_agent import career_chat_ai

app = FastAPI(

    title="JobPilot AI Brain"

)





# ================================
# HOME
# ================================


@app.get("/")

def home():


    return {

        "message":

        "JobPilot AI Brain Running 🧠"

    }






# ================================
# RESUME ANALYZER
# ================================


class ResumeRequest(BaseModel):

    resume_text:str




@app.post("/analyze-resume")

def analyze_resume(

    data:ResumeRequest

):


    result = analyze_resume_ai(

        data.resume_text

    )


    return result







# ================================
# JOB MATCH AGENT
# ================================


class JobMatchRequest(BaseModel):

    resume_analysis:dict

    job_description:str




@app.post("/match-job")

def match_job(

    data:JobMatchRequest

):


    result = match_job_ai(

        data.resume_analysis,

        data.job_description

    )


    return result








# ================================
# JOB FINDER
# ================================



@app.get("/find-jobs")

def get_jobs():


    jobs = find_jobs()



    return {

        "total":len(jobs),

        "jobs":jobs

    }








# ================================
# JOB RANKING PIPELINE
# ================================


class RankingRequest(BaseModel):

    resume_analysis:dict

    jobs:list





@app.post("/rank-jobs")

def rank_jobs(

    data:RankingRequest

):



    result = rank_jobs_ai(

        data.resume_analysis,

        data.jobs

    )



    return {


        "total":len(result),


        "ranked_jobs":result


    }









# ================================
# EMAIL GENERATOR
# ================================


class GenerateEmailRequest(BaseModel):

    candidate:dict

    job:dict





@app.post("/generate-email")

def generate_email(

    data:GenerateEmailRequest

):



    email = generate_email_ai(

        data.candidate,

        data.job

    )



    return {

        "generated_email":email

    }









# ================================
# GMAIL LOGIN
# ================================



@app.get("/gmail-login")

def gmail_login():



    return {


        "url":

        create_auth_url()


    }






# ================================
# GOOGLE CALLBACK
# ================================



@app.get("/auth/callback")

def auth_callback(

    code:str

):



    tokens = get_token_from_code(

        code

    )



    return tokens










# ================================
# SEND EMAIL
# ================================



class SendEmailRequest(BaseModel):

    to_email:str

    subject:str

    body:str





@app.post("/send-email")

def send_email(

    data:SendEmailRequest

):



    result = send_job_email(

        to_email=data.to_email,

        subject=data.subject,

        body=data.body

    )




    return {


        "message":

        "Email sent successfully 🚀",


        "result":

        result

    }










# ================================
# AUTO APPLY
# ================================



class AutoApplyRequest(BaseModel):

    candidate:dict





@app.post("/auto-apply")

def auto_apply(

    data:AutoApplyRequest

):



    result = auto_apply_ai(

        data.candidate

    )



    return result





from pydantic import BaseModel



class ChatRequest(BaseModel):

    message:str

    candidate:dict

    history:list=[]




@app.post("/career-chat")

def career_chat(
    req:ChatRequest
):


    response = career_chat_ai(

        req.message,

        req.candidate,

        req.history

    )


    return {

        "reply":response

    }


# ================================
# HR REPLY CHECKER
# ================================



@app.get("/check-replies")

def check_replies():



    result = read_hr_replies()



    return result