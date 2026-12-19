# Introduction to FastAPI

## What is FastAPI?
FastAPI is a modern, high-performance Python web framework used to build RESTful APIs. It is based on standard Python type hints and automatically provides API documentation.

## Key Features
- Fast and high-performance
- Automatic API documentation
- Built-in data validation
- Easy to learn and use
- Supports asynchronous programming

## FastAPI Architecture
Client Request → FastAPI Application → Business Logic → Response

## Setting Up a FastAPI Project

### Installation
```bash
pip install fastapi uvicorn
```

### Basic Application
```python
from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def home():
    return {"message": "Hello World"}
```

### Run Application
```bash
uvicorn main:app --reload
```

## API Endpoints
Endpoints are URLs used to access application resources.

Example:
```python
@app.get("/employees")
def get_employees():
    return {"employees": []}
```