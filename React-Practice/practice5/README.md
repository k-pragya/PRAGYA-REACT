# FastAPI Hands-on Practice

## 1. Project Overview

This project contains hands-on exercises completed as part of Capgemini Full Stack Developer training. The objective was to understand FastAPI fundamentals and learn how to develop, test, and document RESTful APIs using Python.

The exercises were implemented step by step to gain practical experience in API development, data validation, documentation, and error handling using FastAPI.

---

## 2. Topics Covered

### Introduction to FastAPI
- Introduction to FastAPI and its key features.
- Setting up the FastAPI development environment.
- Creating the first FastAPI application.
- Running applications using Uvicorn.
- Understanding API endpoints and HTTP requests.

### API Routing
- Creating API endpoints using GET, POST, PUT, and DELETE methods.
- Working with path parameters and query parameters.
- Implementing Employee CRUD operations.
- Retrieving employee details using employee ID.
- Adding new employee records.
- Updating existing employee records.
- Deleting employee records.

### Request and Response Models
- Creating Pydantic models using `BaseModel`.
- Defining request and response schemas.
- Validating incoming request data.
- Applying validations using `Field()`.
- Email validation using `EmailStr`.
- Understanding data types and validation rules.

### API Documentation
- Understanding automatic API documentation generation.
- Exploring FastAPI documentation features.
- Using Swagger UI and OpenAPI.
- Testing API endpoints through Swagger UI.

### Error Handling
- Understanding HTTP status codes.
- Handling invalid requests.
- Using `HTTPException` for exception handling.
- Returning meaningful error messages.
- Handling employee records that do not exist.

---

## 3. Technologies Used

- **Python** – Backend programming language.
- **FastAPI** – Modern framework for building REST APIs.
- **Uvicorn** – ASGI server used to run FastAPI applications.
- **Pydantic** – Data validation and serialization library.

---

## 4. Project Structure

```text
practice5/
│
├── main.py
└── README.md
```

---

## 5. How to Run the Application

### Step 1: Activate the Virtual Environment

```bash
venv\Scripts\activate
```

### Step 2: Install Required Dependencies

```bash
python -m pip install fastapi uvicorn email-validator

```

### Step 3: Run the Application

```bash
python -m uvicorn main:app --reload
```

### Step 4: Access the Application

Open your browser and navigate to:

```text
http://127.0.0.1:8000
```

### Step 5: Access Interactive API Documentation

Swagger UI:

```text
http://127.0.0.1:8000/docs
```

OpenAPI Documentation:

```text
http://127.0.0.1:8000/openapi.json
```

---

## 6. Features Implemented

- Employee CRUD API operations.
- Data validation using Pydantic models.
- Email validation with `EmailStr`.
- Path and query parameter handling.
- Automatic API documentation.
- Exception handling using `HTTPException`.
- Proper HTTP status code management.
- API testing through Swagger UI.

---

## 7. Learning Outcomes

Through these hands-on exercises, I gained practical experience with:

- FastAPI application development.
- RESTful API design and implementation.
- API routing and HTTP methods.
- Request and response model validation.
- Data validation using Pydantic.
- Interactive API documentation using Swagger UI.
- Exception handling and error management.
- Testing and debugging APIs independently.

This practice strengthened my understanding of backend development concepts and improved my ability to build, validate, document, and test APIs using FastAPI.