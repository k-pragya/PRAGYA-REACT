# API Routing

## GET Method
Used to retrieve data.

```python
@app.get("/employees")
def get_employees():
    return employees
```

## POST Method
Used to create data.

```python
@app.post("/employees")
def add_employee(employee: Employee):
    return employee
```

## PUT Method
Used to update existing records.

```python
@app.put("/employees/{id}")
def update_employee(id: int):
    pass
```

## DELETE Method
Used to remove records.

```python
@app.delete("/employees/{id}")
def delete_employee(id: int):
    pass
```

## Path Parameters
Used to pass values in the URL.

```python
@app.get("/employees/{id}")
def get_employee(id: int):
    return id
```

## Query Parameters
Used to filter or search data.

```python
@app.get("/employees")
def get_employee(name: str):
    return name
```

## Response Handling
FastAPI automatically converts Python objects into JSON responses.