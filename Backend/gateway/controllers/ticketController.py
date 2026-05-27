from fastapi import APIRouter, Header
from models.schemas import TicketSchema
import httpx

router = APIRouter(prefix="/ticketservice")

SPRING_URL = "http://localhost:8082/"


# CREATE TICKET
@router.post("/create")
async def create_ticket(
    T: TicketSchema,
    Token:str = Header(...)
):

    async with httpx.AsyncClient() as client:

        response = await client.post(

            SPRING_URL + "ticket/create",

            json=T.model_dump(),

            headers={
                "Token":Token
            }
        )

    return response.json()


# GET ALL TICKETS
@router.get("/all")
async def get_all_tickets():

    async with httpx.AsyncClient() as client:

        response = await client.get(
            SPRING_URL + "ticket/all"
        )

    return response.json()


# MY TICKETS
@router.get("/mytickets")
async def my_tickets(
    Token:str = Header(...)
):

    async with httpx.AsyncClient() as client:

        response = await client.get(

            SPRING_URL + "ticket/mytickets",

            headers={
                "Token":Token
            }
        )

    return response.json()


# MANAGER VIEW
@router.get("/manager")
async def manager(
    Token:str = Header(...)
):

    async with httpx.AsyncClient() as client:

        response = await client.get(

            SPRING_URL + "ticket/manager",

            headers={
                "Token":Token
            }
        )

    return response.json()


# RESOLVE TICKET
@router.put("/resolve/{ID}")
async def resolve_ticket(
    ID:int,
    Token:str = Header(...)
):

    async with httpx.AsyncClient() as client:

        response = await client.put(

            SPRING_URL + f"ticket/resolve/{ID}",

            headers={
                "Token":Token
            }
        )

    return response.json()