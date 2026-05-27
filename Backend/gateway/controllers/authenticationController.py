from fastapi import APIRouter, Header
from models.schemas import SignupSchema, SigninSchema
import httpx

router = APIRouter(prefix="/authservice")

SPRING_URL = "http://localhost:8082/"


# SIGNUP
@router.post("/signup")
async def signup(U: SignupSchema):

    async with httpx.AsyncClient() as client:

        response = await client.post(

            SPRING_URL + "user/signup",

            json=U.model_dump()
        )

    return response.json()


# SIGNIN
@router.post("/signin")
async def signin(U: SigninSchema):

    async with httpx.AsyncClient() as client:

        response = await client.post(

            SPRING_URL + "user/signin",

            json=U.model_dump()
        )

    return response.json()


# USER INFO
@router.get("/uinfo")
async def uinfo(Token: str = Header(...)):

    async with httpx.AsyncClient() as client:

        response = await client.get(

            SPRING_URL + "user/uinfo",

            headers={
                "Token": Token
            }
        )

    return response.json()


# PROFILE
@router.get("/profile")
async def profile(Token: str = Header(...)):

    async with httpx.AsyncClient() as client:

        response = await client.get(

            SPRING_URL + "user/profile",

            headers={
                "Token": Token
            }
        )

    return response.json()


# GET ALL USERS
@router.get("/getallusers/{PAGE}/{SIZE}")
async def get_all_users(
    PAGE: int,
    SIZE: int,
    Token: str = Header(...)
):

    async with httpx.AsyncClient() as client:

        response = await client.get(

            f"{SPRING_URL}user/getallusers/{PAGE}/{SIZE}",

            headers={
                "Token": Token
            }
        )

    return response.json()


# GET USER BY ID
@router.get("/getuser/{ID}")
async def get_user(
    ID: int,
    Token: str = Header(...)
):

    async with httpx.AsyncClient() as client:

        response = await client.get(

            f"{SPRING_URL}user/getuser/{ID}",

            headers={
                "Token": Token
            }
        )

    return response.json()


# DELETE USER
@router.delete("/deleteuser/{ID}")
async def delete_user(
    ID: int,
    Token: str = Header(...)
):

    async with httpx.AsyncClient() as client:

        response = await client.delete(

            f"{SPRING_URL}user/deleteuser/{ID}",

            headers={
                "Token": Token
            }
        )

    return response.json()