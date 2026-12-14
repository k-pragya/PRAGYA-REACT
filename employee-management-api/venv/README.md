Employee Management API

1. Project Overview

Employee Management API is a RESTful backend application developed using Python and FastAPI.
The project demonstrates the implementation of CRUD (Create, Read, Update and Delete) operations for managing employee records. It allows users to add new employees, retrieve employee information, update existing records and delete employees through API endpoints.
The application also incorporates Pydantic validation, appropriate HTTP status codes, exception handling and automatic API documentation.

2. Features Implemented

Get All Employees: Retrieve the complete list of employee records.
Get Employee by ID: Retrieve a particular employee using their unique ID.
Add Employee: Create a new employee record.
Update Employee: Modify the details of an existing employee.
Delete Employee: Remove an employee record using their ID.
Input Validation: Validate employee fields using Pydantic, Field() and EmailStr.
Exception Handling: Handle cases where an employee does not exist.
API Documentation: Automatically generate interactive documentation using Swagger UI.

3. API Endpoints

HTTP MethodEndpointDescriptionGET/employeesRetrieve all employeesGET/employees/{employee_id}Retrieve employee by IDPOST/employeesAdd a new employeePUT/employees/{employee_id}Update employee detailsDELETE/employees/{employee_id}Delete an employee

4. Technologies Used

Python: Used for backend development.
FastAPI: Used to create RESTful API endpoints.
Uvicorn: Used as the application server.
Pydantic: Used for request validation and response models.
Swagger UI: Used for API documentation and testing.

5. Project Structure

employee-management-api/
│
├── main.py
├── venv/
└── README.md

6. Installation and Execution

Step 1: Create and activate a virtual environment
python -m venv venv
Windows PowerShell:
.\venv\Scripts\Activate.ps1

Step 2: Install dependencies
pip install fastapi uvicorn email-validator

Step 3: Run the FastAPI application
python -m uvicorn main:app --reload

Step 4: Access the application

Base URL:
http://127.0.0.1:8000

Swagger UI documentation:
http://127.0.0.1:8000/docs

OpenAPI specification:
http://127.0.0.1:8000/openapi.json

7. Testing

All five API endpoints can be tested through Swagger UI.
The application supports:
Retrieving employee records.
Creating employee records with valid input.
Updating existing employee details.
Deleting employee records.
Testing invalid input and missing employee IDs.
Verifying appropriate HTTP status codes and error responses.

8. HTTP Status Codes

Status CodeDescription200OK – Request completed successfully201Created – Employee successfully added204No Content – Employee successfully deleted404Not Found – Employee record does not exist422Unprocessable Entity – Input validation failed

9. Learning Outcomes

This project provided practical experience in backend API development using FastAPI. It helped strengthen my understanding of REST architecture, CRUD operations, Pydantic models, request validation, response handling, HTTP status codes, exception handling and API documentation.