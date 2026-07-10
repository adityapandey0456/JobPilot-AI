import os

from dotenv import load_dotenv

from google_auth_oauthlib.flow import Flow


load_dotenv()


print(
    "CLIENT ID LOADED:",
    os.getenv("GOOGLE_CLIENT_ID")
)


SCOPES = [

    "https://www.googleapis.com/auth/gmail.send",

    "https://www.googleapis.com/auth/gmail.readonly"

]


def get_flow():

    flow = Flow.from_client_config(
        {
            "web": {

                "client_id":
                os.getenv("GOOGLE_CLIENT_ID"),

                "client_secret":
                os.getenv("GOOGLE_CLIENT_SECRET"),

                "auth_uri":
                "https://accounts.google.com/o/oauth2/auth",

                "token_uri":
                "https://oauth2.googleapis.com/token",

                "redirect_uris": [
                    os.getenv("GOOGLE_REDIRECT_URI")
                ]

            }
        },

        scopes=SCOPES,

        autogenerate_code_verifier=False
    )


    flow.redirect_uri = (
        os.getenv("GOOGLE_REDIRECT_URI")
    )


    return flow



def create_auth_url():

    flow = get_flow()

    url, state = flow.authorization_url(

        access_type="offline",

        prompt="consent",

        include_granted_scopes="true"

    )

    return url



def get_token_from_code(code):

    flow = get_flow()


    flow.fetch_token(
        code=code
    )


    credentials = flow.credentials


    return {

        "access_token":
        credentials.token,


        "refresh_token":
        credentials.refresh_token

    }