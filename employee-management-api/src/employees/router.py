from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from typing import List

from src.employees import controller
from src.employees.dtos import ( EmployeeRequest, EmployeeResponse, DeleteResponse )
from src.utils.db import get_db

employee_routes = APIRouter( prefix="/employees", tags=["Employees"] )

@employee_routes.get("",
    response_model=list[EmployeeResponse],
    status_code=status.HTTP_200_OK
)
def get_all_employees(db: Session = Depends(get_db)):
    return controller.get_all_employees(db)

@employee_routes.get("/{employee_id}",
    response_model=EmployeeResponse,
    status_code=status.HTTP_200_OK 
) 
def get_employee_by_id( employee_id: int, db: Session = Depends(get_db)):
    return controller.get_employee_by_id(employee_id, db)

@employee_routes.post("",
    response_model=EmployeeResponse,
    status_code=status.HTTP_201_CREATED,
)
def add_employee( body: EmployeeRequest, db: Session = Depends(get_db)):
    return controller.add_employee(body, db)

@employee_routes.put("/{employee_id}",
    response_model=EmployeeResponse,
    status_code=status.HTTP_200_OK
)
def update_employee( employee_id: int, body: EmployeeRequest, db: Session = Depends(get_db)):
    return controller.update_employee(employee_id, body , db)

@employee_routes.delete("/{employee_id}",
    response_model=DeleteResponse,
    status_code=status.HTTP_200_OK
)
def delete_employee( employee_id: int, db: Session = Depends(get_db)):
    return controller.delete_employee(employee_id, db)

