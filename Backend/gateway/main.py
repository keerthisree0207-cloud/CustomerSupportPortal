from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from controllers import *

app = FastAPI()

origins = ["http://localhost:5174"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

app.include_router(AuthenticationController)
app.include_router(TicketController)

@app.get("/")
def home():
    return "Customer Support Portal Gateway Started"