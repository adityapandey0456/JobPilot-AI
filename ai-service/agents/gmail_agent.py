import os
import base64

from email.mime.text import MIMEText

from dotenv import load_dotenv

from google.oauth2.credentials import Credentials

from googleapiclient.discovery import build


load_dotenv()



def send_job_email(
        to_email,
        subject,
        body
):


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


    message = MIMEText(
        body
    )


    message["to"] = to_email


    message["subject"] = subject


    encoded = base64.urlsafe_b64encode(

        message.as_bytes()

    ).decode()



    send_message = (

        service
        .users()
        .messages()
        .send(

            userId="me",

            body={
                "raw": encoded
            }

        )
        .execute()

    )


    return send_message