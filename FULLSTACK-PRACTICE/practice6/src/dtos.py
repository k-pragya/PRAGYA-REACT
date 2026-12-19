from pydantic import BaseModel, EmailStr, Field, ConfigDict

class EmployeeRequest(BaseModel):
    name: str = Field(min_length=2, max_length=50)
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