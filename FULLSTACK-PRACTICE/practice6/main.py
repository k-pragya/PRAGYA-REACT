from fastapi import FastAPI, HTTPException, Depends, status
from sqlalchemy.orm import Session
from sqlalchemy import text
from sqlalchemy.exc import IntegrityError, SQLAlchemyError

from src.database import engine, Base, get_db
from src.models import Employee
from src.dtos import EmployeeRequest, EmployeeResponse, DeleteResponse

Base.metadata.create_all(bind=engine)

app = FastAPI()

@app.get("/")
def home():
    with engine.connect() as connection:
        connection.execute(text("SELECT 1"))

    return {
        "message": "FastAPI connected to PostgreSQL successfully"
    }

# @app.post("/employees", status_code=status.HTTP_201_CREATED)
# def add_employee(
#     name: str,
#     email: str,
#     department: str,
#     city: str,
#     db: Session = Depends(get_db)
# ):

#     new_employee = Employee(
#         name=name,
#         email=email,
#         department=department,
#         city=city
#     )

#     db.add(new_employee)
#     db.commit()
#     db.refresh(new_employee)

#     return new_employee

@app.post(
    "/employees",
    response_model=EmployeeResponse,
    status_code=status.HTTP_201_CREATED
)
def add_employee(
    employee: EmployeeRequest,
    db: Session = Depends(get_db)
):
    try:
        existing_employee = db.query(Employee).filter(
            Employee.email == employee.email
        ).first()

        if existing_employee:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Employee with this email already exists"
            )

        new_employee = Employee(
            name=employee.name,
            email=employee.email,
            department=employee.department,
            city=employee.city
        )

        db.add(new_employee)
        db.commit()
        db.refresh(new_employee)

        return new_employee

    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Employee data violates a database constraint"
        )

    except SQLAlchemyError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Database operation failed"
        )

# @app.get("/employees")
# def get_all_employees(db: Session = Depends(get_db)):

#     employees = db.query(Employee).all()

#     return employees

@app.get(
    "/employees",
    response_model=list[EmployeeResponse]
)
def get_all_employees(db: Session = Depends(get_db)):
    try:
        employees = db.query(Employee).all()
        return employees

    except SQLAlchemyError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Database error occurred while retrieving employees"
        )


# @app.get("/employees/{employee_id}")
# def get_employee_by_id(
#     employee_id: int,
#     db: Session = Depends(get_db)
# ):

#     employee = db.query(Employee).filter(
#         Employee.id == employee_id
#     ).first()

#     if not employee:
#         raise HTTPException(
#             status_code=status.HTTP_404_NOT_FOUND,
#             detail="Employee not found"
#         )

#     return employee

@app.get(
    "/employees/{employee_id}",
    response_model=EmployeeResponse
)
def get_employee_by_id(
    employee_id: int,
    db: Session = Depends(get_db)
):
    try:
        employee = db.query(Employee).filter(
            Employee.id == employee_id
        ).first()

        if not employee:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Employee not found"
            )

        return employee

    except SQLAlchemyError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Database error occurred while retrieving employee"
        )


# @app.put("/employees/{employee_id}")
# def update_employee(
#     employee_id: int,
#     name: str,
#     email: str,
#     department: str,
#     city: str,
#     db: Session = Depends(get_db)
# ):

#     employee = db.query(Employee).filter(
#         Employee.id == employee_id
#     ).first()

#     if not employee:
#         raise HTTPException(
#             status_code=status.HTTP_404_NOT_FOUND,
#             detail="Employee not found"
#         )

#     employee.name = name
#     employee.email = email
#     employee.department = department
#     employee.city = city

#     db.commit()
#     db.refresh(employee)

#     return employee

@app.put(
    "/employees/{employee_id}",
    response_model=EmployeeResponse
)
def update_employee(
    employee_id: int,
    updated_employee: EmployeeRequest,
    db: Session = Depends(get_db)
):
    try:
        employee = db.query(Employee).filter(
            Employee.id == employee_id
        ).first()

        if not employee:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Employee not found"
            )

        duplicate_email = db.query(Employee).filter(
            Employee.email == updated_employee.email,
            Employee.id != employee_id
        ).first()

        if duplicate_email:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Email already belongs to another employee"
            )

        employee.name = updated_employee.name
        employee.email = updated_employee.email
        employee.department = updated_employee.department
        employee.city = updated_employee.city

        db.commit()
        db.refresh(employee)

        return employee

    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Employee data violates a database constraint"
        )

    except SQLAlchemyError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Database operation failed"
        )


# @app.delete("/employees/{employee_id}")
# def delete_employee(
#     employee_id: int,
#     db: Session = Depends(get_db)
# ):

#     employee = db.query(Employee).filter(
#         Employee.id == employee_id
#     ).first()

#     if not employee:
#         raise HTTPException(
#             status_code=status.HTTP_404_NOT_FOUND,
#             detail="Employee not found"
#         )

#     db.delete(employee)
#     db.commit()

#     return {
#         "message": "Employee deleted successfully",
#         "employee_id": employee_id
#     }

@app.delete(
    "/employees/{employee_id}",
    response_model=DeleteResponse
)
def delete_employee(
    employee_id: int,
    db: Session = Depends(get_db)
):
    try:
        employee = db.query(Employee).filter(
            Employee.id == employee_id
        ).first()

        if not employee:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Employee not found"
            )

        db.delete(employee)
        db.commit()

        return {
            "message": "Employee deleted successfully",
            "employee_id": employee_id
        }

    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Cannot delete employee due to a database constraint"
        )

    except SQLAlchemyError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Database operation failed"
        )

        