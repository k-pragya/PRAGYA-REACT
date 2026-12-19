from fastapi import FastAPI

# from mockData import employees

from src.utils.db import Base, engine
from src.employees.models import Employee
from src.employees.router import employee_routes

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Employee Management API",
    description="API to manage employee records",
    version="2.0.0"
)

app.include_router(employee_routes)