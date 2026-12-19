from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError, SQLAlchemyError
from fastapi import HTTPException, status
from src.employees.models import Employee
from src.employees.dtos import EmployeeRequest

def get_all_employees(db: Session):
    employees = db.query(Employee).all()
    return employees

def get_employee_by_id(employee_id: int, db: Session):
    employee = db.query(Employee).filter(Employee.id == employee_id).first()
    if not employee:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Employee not found.Please provide a valid employee ID"
    )
    return employee

    # for employee in employees:
    #     if employee["id"] == employee_id:
    #         return employee
    # return {"message" : "Employee not found"}

def add_employee(body:EmployeeRequest, db: Session):

    existing_employee = db.query(Employee).filter(Employee.email == body.email).first()
    if existing_employee: 
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Employe with this email already exists"
            )

    # new_employee = Employee(
    #     name=employee.name,
    #     email=employee.email,
    #     department=employee.department,
    #     city=employee.city
    # )
    data = body.model_dump()
    new_employee = Employee(**data)

    try:
        db.add(new_employee)
        db.commit()
        db.refresh(new_employee)

    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Employe with this email already exists"
        )

    except SQLAlchemyError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Database operation failed"
        )

    return new_employee
    # new_id = max((emp["id"] for emp in employees), default=0 ) + 1

    # new_employee = {
    #     "id": new_id,
    #     **employee.model_dump()
    # }

    # employees.append(new_employee)
    # return new_employee

def update_employee(employee_id: int, body: EmployeeRequest, db: Session):
    employee = db.query(Employee).filter(Employee.id == employee_id).first()
    if not employee: 
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Cannot update employee.Employee ID does not exist"
        )

    duplicate_email = db.query(Employee).filter(
        Employee.email == body.email,
        Employee.id != employee_id).first()
    
    if duplicate_email:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Email already belongs to another employee."
        )
    
    try:
        # employee.name = updated_employee.name
        # employee.email = updated_employee.email
        # employee.department = updated_employee.department
        # employee.city = updated_employee.city

        data = body.model_dump()

        for field, value in data.items():
            setattr(employee, field, value)

        db.add(employee)
        db.commit()
        db.refresh(employee)

    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail= "Unable to update employees due to duplicate data"
        )
    
    except SQLAlchemyError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Database operation failed"
        )

    return employee
                        
    # for index, employee in enumerate(employees):
    #     if employee["id"] == employee_id:
    #         employees[index] = {
    #             "id": employee_id,
    #             **updated_employee.model_dump()
    #         }
    #         return employees[index]
    # # return {"message":"Employee not found"}
    # raise HTTPException(
    #     status_code=status.HTTP_404_NOT_FOUND,
    #     detail="Cannot update employee.Employee ID does not exist"
    # )

def delete_employee(employee_id: int, db: Session):
    
    employee = db.query(Employee).filter(Employee.id == employee_id).first()
    if not employee:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Cannot delete employee. Employee ID does not exist"
        )
    try:
        db.delete(employee)
        db.commit()

    except SQLAlchemyError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Database error occurred while deleting employee"
        )
    
    return {
        "message": "Employee deleted successfully",
        "employee_id": employee_id
    }

    # for index, employee in enumerate(employees):
    #     if employee["id"] == employee_id:
    #         employees.pop(index)
    #         return {
    #              "message":"Employee deleted successfully",
    #              "employee_id": employee_id
    #         }
    # # return { "message": "Employee not found"}
    # raise HTTPException(
    #     status_code=status.HTTP_404_NOT_FOUND,
    #     detail="Cannot delete employee.Employee ID does not exist"
    # )

# status Provides readable constants for HTTP status codes.
# Depends Used for FastAPI dependency injection. You use it to obtain a database session from get_db().
# IntegrityError Represents database integrity constraint violations. For example, attempting to insert a duplicate email.
# SQLAlchemyError is A general base exception class for SQLAlchemy errors. It can catch other SQLAlchemy errors that are not handled by a more specific exception

# Base.metadata.create_all(bind=engine) This statement creates database tables based on your SQLAlchemy models.

