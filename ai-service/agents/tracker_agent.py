import requests


BACKEND_URL = (
    "http://localhost:5000/api/applications"
)



def save_application(data):


    response = requests.post(

        BACKEND_URL,

        json=data

    )


    return response.json()