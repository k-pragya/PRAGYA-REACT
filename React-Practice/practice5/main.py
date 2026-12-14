from fastapi import FastAPI, HTTPException, status
from pydantic import BaseModel, Field, EmailStr

app= FastAPI(
    title="Employee Management API",
    description="API for creating,retrieving,updating and deleting employee records.",
    version="1.0.0"
)

@app.get("/")
def home():
    return{
        "message": "Welcome to my first FastAPI application!"
    }

@app.get("/about")
def about():
    return{
        "application":"My First FastAPI App",
        "developer":"Pragya",
        "technology":"FastAPI"
    }

@app.get("/students/{student_id}")
def get_student(student_id: int):
    return {
        "student_id": student_id,
        "message": "Student details retrieved successfully"
    }

@app.get("/students")
def get_students(city: str = "Mumbai"):
    return{
        "selected city": city
    }

employees = [
    {
        "id":1,
        "name":"Pragya",
        "email":"pragya@example.com",
        "department": " IT",
        "city": "Mumbai"
    },
    {
        "id":2,
        "name":"Shambhawi",
        "email":"sham@example.com",
        "department": " Finance",
        "city": "Bangalore"
    }
]

class EmployeeRequest(BaseModel):
    name: str = Field(min_length=2,max_length=50)
    email: EmailStr
    department: str = Field(min_length=2)
    city: str = Field(min_length=2)

class EmployeeResponse(BaseModel):
    id: int
    name: str
    email: EmailStr
    department: str
    city: str

class DeleteResponse(BaseModel):
    message: str
    employee_id: int

@app.get("/employees",
        response_model=list[EmployeeResponse],
        tags=["Employees"],
        summary="Get all employees",
        description="Retrieve the complete list of employees."
)
def get_all_employees():
    return employees

@app.get("/employees/{employee_id}",
        response_model=EmployeeResponse,
        tags=["Employees"],
        summary="Get employee by ID",
        description="Retrieve details of a specific employee"
) 
def get_employee_by_id(employee_id: int):
    for employee in employees:
        if employee["id"] == employee_id:
            return employee
    # return {"message" : "Employee not found"}
    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail="Employee not found.Please provide a valid employee ID"
    )

@app.put("/employees/{employee_id}",
        response_model=EmployeeResponse,
        tags=["Employees"],
        summary="Update employee",
        description="Update the details of an existing employee."
)
def update_employee(employee_id: int, updated_employee: EmployeeRequest):
    for index, employee in enumerate(employees):
        if employee["id"] == employee_id:
            employees[index] = {
                "id": employee_id,
                **updated_employee.model_dump()
            }

            return {"message": "Employee updated successfully",
                    "employee": employees[index]
            }
    # return {"message":"Employee not found"}
    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail="Cannot update employee.Employee ID does not exist"
    )

@app.delete("/employees/{employee_id}",
           response_model=DeleteResponse,
           tags=["Employees"],
           summary="Delete employee",
           description="Delete an employee using their ID."
)
def delete_employee(employee_id: int):
    for index, employee in enumerate(employees):
        if employee["id"] == employee_id:
            employees.pop(index)
            return {
                 "message":"Employee deleted successfully",
                 "employee_id": employee_id
            }
    # return { "message": "Employee not found"}
    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail="Cannot delete employee.Employee ID does not exist"
    )

@app.post("/employees",
        response_model=EmployeeResponse,
        tags=["Employees"],
        summary="Add a new employee",
        description="Create a new employee record."
)
def add_employee(employee:EmployeeRequest):
    new_id = max((emp["id"] for emp in employees), default=0 ) + 1

    new_employee = {
        "id": new_id,
        **employee.model_dump()
    }

    employees.append(new_employee)
    return new_employee
