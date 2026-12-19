# Error Handling

## HTTP Status Codes

| Code | Meaning |
|--------|----------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 404 | Not Found |
| 500 | Internal Server Error |

## Exception Handling

```python
from fastapi import HTTPException
```

## HTTPException Example

```python
@app.get("/employee/{id}")
def get_employee(id: int):
    if id not in employees:
        raise HTTPException(
            status_code=404,
            detail="Employee not found"
        )
```

## Custom Error Responses

```python
raise HTTPException(
    status_code=400,
    detail="Invalid input"
)
```

## Benefits of Error Handling
- Improves API reliability
- Provides meaningful feedback
- Helps debugging
- Enhances user experience