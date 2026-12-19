# Request & Response Models

## Pydantic Models
Used for data validation and serialization.

```python
from pydantic import BaseModel

class Employee(BaseModel):
    id: int
    name: str
    email: str
```

## Request Validation
FastAPI validates incoming request data automatically.

```python
@app.post("/employee")
def create_employee(employee: Employee):
    return employee
```

## Response Models
Define the structure of API responses.

```python
@app.get("/employee", response_model=Employee)
def get_employee():
    return employee
```

## Data Types and Constraints

```python
from pydantic import Field

class Employee(BaseModel):
    id: int
    name: str = Field(min_length=3)
```

Common Data Types:
- int
- float
- str
- bool
- list
- EmailStr