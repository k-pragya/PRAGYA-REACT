# 4. Request Validation & Error Handling

## 4.1 Pydantic Schema Validation

Pydantic is a Python library used for data validation and serialization.

FastAPI integrates with Pydantic to validate incoming API requests.

### BaseModel

BaseModel is the parent class used to create Pydantic schemas.

It provides:
- Data validation.
- Type checking and parsing.
- Error reporting.
- Data serialization.

### Field()

Defines additional validation rules.

Important Parameters:

min_length:
Minimum allowed string length.

max_length:
Maximum allowed string length.

gt:
Value must be greater than the specified number.

ge:
Value must be greater than or equal to the specified number.

### EmailStr

Validates email address formatting.

It does not verify whether the email address actually exists.

### Request Schema

Defines the data accepted from the client.

Example:

EmployeeRequest:
- name
- email
- department
- city

### Response Schema

Defines the data returned to the client.

Example:

EmployeeResponse:
- id
- name
- email
- department
- city

### ConfigDict(from_attributes=True)

Allows Pydantic to read values directly from object attributes, including SQLAlchemy ORM objects.

### Validation Flow

1. Client sends request data.
2. FastAPI passes the data to Pydantic.
3. Pydantic validates the fields.
4. If valid, the endpoint executes.
5. If invalid, FastAPI returns HTTP 422.

---

## 4.2 Database Exception Handling

Exception handling manages errors during application execution.

### try

Contains operations that might fail.

### except

Catches matching exceptions.

### finally

Executes cleanup operations regardless of success or failure.

### IntegrityError

A SQLAlchemy exception raised when database integrity constraints are violated.

Examples:
- Duplicate unique values.
- Foreign key constraint violations.
- NOT NULL constraint violations.

### SQLAlchemyError

A general base class for SQLAlchemy exceptions.

It handles broader SQLAlchemy-related failures.

### Why IntegrityError Comes First

IntegrityError is a subclass of SQLAlchemyError.

Therefore, the specific IntegrityError handler should appear before the general SQLAlchemyError handler.

### db.rollback()

Rolls back uncommitted database changes.

It also helps reset session transaction state after certain database failures.

### HTTPException

FastAPI uses HTTPException to return meaningful HTTP error responses.

It includes:
- Status code
- Error message

### Exception Handling Flow

1. Database operation executes.
2. An exception occurs.
3. The matching except block handles it.
4. rollback() executes when necessary.
5. FastAPI returns an appropriate HTTP error.

---

## 4.3 HTTP Status Codes

HTTP status codes indicate the result of an API request.

### Success Codes

200 OK:
Request completed successfully.

201 Created:
New resource created successfully.

204 No Content:
Request succeeded without a response body.

### Client Error Codes

400 Bad Request:
Invalid request.

404 Not Found:
Requested resource does not exist.

409 Conflict:
Request conflicts with existing data.

422 Unprocessable Entity:
Request validation failed.

### Server Error Codes

500 Internal Server Error:
Unexpected server-side failure.

503 Service Unavailable:
Service temporarily unavailable.

### Common API Responses

| Scenario | Status Code |
|----------|-------------|
| Retrieve employee | 200 |
| Create employee | 201 |
| Update employee | 200 |
| Delete employee | 200 |
| Employee not found | 404 |
| Duplicate email | 409 |
| Invalid request data | 422 |
| Unexpected database error | 500 |

---

## 4.4 Duplicate Record Handling

Duplicate record handling prevents conflicting data from being stored.

Example:

Two employees should not have the same email address when the email column is unique.

### Application-Level Validation

Before inserting or updating a record, the application checks whether the email already exists.

If it exists, HTTP 409 Conflict is returned.

### Database-Level Validation

The unique=True constraint ensures PostgreSQL rejects duplicate email values.

### Why Both Are Important

Application-level validation:
Provides meaningful error messages before attempting an operation.

Database-level validation:
Ensures uniqueness even when simultaneous requests occur.

### Duplicate Handling Flow

1. Client submits employee information.
2. Application checks whether the email exists.
3. If duplicate, HTTP 409 is returned.
4. Otherwise, the database operation proceeds.
5. PostgreSQL enforces the unique constraint.
6. If the constraint is violated, IntegrityError is raised.
7. rollback() rolls back the failed transaction.
8. An appropriate error response is returned.

### Key Learning

Pydantic validates API data before processing.

HTTP status codes communicate request results.

IntegrityError handles database constraint violations, while SQLAlchemyError handles broader SQLAlchemy failures.

Application-level validation and database constraints work together to prevent duplicate records.