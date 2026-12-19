from pydantic import BaseModel, EmailStr, Field, ConfigDict

class EmployeeRequest(BaseModel):
    name: str = Field(min_length=2,max_length=50)
    email: EmailStr
    department: str = Field(min_length=2)
    city: str = Field(min_length=2)

class EmployeeResponse(BaseModel):

    model_config = ConfigDict(from_attributes=True)
    id: int
    name: str
    email: EmailStr
    department: str
    city: str 

class DeleteResponse(BaseModel):
    message: str
    employee_id: int

# dtos.py file handles data validation and defines the structure of API requests and responses.

# DTO stands for Data Transfer Object.
# It describes the data transferred between different parts of an application.
# In your project, Pydantic models act as DTOs.
# They define what information clients can send and what information your API returns.

# Your models.py file describes how data is stored in PostgreSQL.
# Your dtos.py file describes how data enters and leaves the API.

# BaseModel is provided by Pydantic. It enables: Data validation, Type checking, Data parsing, Automatic validation error reporting, Integration with FastAPI request bodies.
# Field allows you to define additional validation rules.
# EmailStr is a Pydantic type that validates email address formatting.

# ConfigDict(from_attributes=True)
# Your SQLAlchemy query returns an Employee ORM object.
# But your FastAPI response is defined using a Pydantic model.
# Pydantic needs to read information from that ORM object.
# Setting from_attributes=True allows Pydantic to extract values from object attributes.