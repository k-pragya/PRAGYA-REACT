# Employee Management API
### FastAPI | PostgreSQL | SQLAlchemy | Pydantic

## 1. Project Overview

This project is an Employee Management REST API developed using FastAPI, PostgreSQL, SQLAlchemy ORM, and Pydantic.

It performs CRUD operations on employee records stored permanently in PostgreSQL.

The application follows a modular architecture where API routes, business logic, database models, validation schemas, and database configuration are maintained in separate files.

### Features

- Add, retrieve, update, and delete employees.
- Validate employee information using Pydantic.
- Prevent duplicate email addresses.
- Handle invalid employee IDs.
- Handle database exceptions and transactions.
- Use separate routers and controllers.
- Manage database connections using SQLAlchemy.
- Store configuration using environment variables.
- Test endpoints using Swagger UI.

---

## 2. Project Structure

EMPLOYEE_MANAGEMENT_API/
│
├── src/
│   │
│   ├── employees/
│   │   ├── __init__.py
│   │   ├── controller.py
│   │   ├── dtos.py
│   │   ├── models.py
│   │   └── router.py
│   │
│   └── utils/
│       ├── __init__.py
│       ├── db.py
│       └── settings.py
│
├── .env
├── .gitignore
├── main.py
└── requirements.txt

### File Responsibilities

- main.py: Creates the FastAPI application and registers routers.
- router.py: Defines API endpoints and handles incoming HTTP requests.
- controller.py: Contains CRUD operations and database logic.
- models.py: Defines the Employee database table.
- dtos.py: Defines request and response validation schemas.
- db.py: Configures the database engine and sessions.
- settings.py: Reads database configuration from environment variables.
- .env: Stores database connection information.
- requirements.txt: Lists project dependencies.

### Why Separate Files?

Separating responsibilities makes the application easier to understand, maintain, test, and extend.

Instead of writing all database operations inside main.py, the router receives requests and forwards them to the controller.

The controller performs the required database operations.

---

## 3. settings.py - Environment Configuration

This file manages application configuration using Pydantic Settings.

### BaseSettings

BaseSettings reads configuration values from environment variables.

### SettingsConfigDict

Configures how environment variables are loaded.

Example:

model_config = SettingsConfigDict(
    env_file=".env",
    extra="ignore"
)

- env_file=".env": Reads variables from the .env file.
- extra="ignore": Ignores additional configuration values not declared in Settings.

### DB_CONNECTION

Stores the PostgreSQL connection URL.

Example:

DB_CONNECTION=postgresql://postgres:PASSWORD@localhost:5432/employee_db

### settings = Settings()

Creates a Settings object containing the configured database connection.

### Why Use settings.py?

- Separates configuration from application logic.
- Avoids hardcoding database credentials.
- Makes configuration easier to maintain.
- Supports different development environments.

---

## 4. db.py - Database Configuration

This file establishes communication between FastAPI and PostgreSQL.

### Base = declarative_base()

Creates the parent class for SQLAlchemy models.

The Employee model inherits from Base so SQLAlchemy can recognize it as a database-mapped class.

### create_engine()

Creates a SQLAlchemy engine using the database connection URL.

Example:

engine = create_engine(url=settings.DB_CONNECTION)

The engine manages database connectivity.

### LocalSession = sessionmaker()

Creates a factory for generating database sessions.

Example:

LocalSession = sessionmaker(bind=engine)

A session manages database queries, ORM objects, and transactions.

### get_db()

Manages database sessions for API requests.

Execution:

1. LocalSession() creates a database session.
2. yield session provides it to FastAPI.
3. The API endpoint uses the session.
4. finally closes the session.

### Why yield?

yield allows FastAPI to provide the database session and execute cleanup afterward.

### Why finally?

finally ensures the session closes even when an error occurs.

---

## 5. models.py - Database Model

This file defines the Employee table structure.

### class Employee(Base)

Employee inherits from Base, allowing SQLAlchemy to recognize it as a database model.

### __tablename__ = "employees"

Specifies the PostgreSQL table name.

### Columns

1. id
   - Integer primary key.
   - Uniquely identifies each employee.
   - PostgreSQL generates the ID automatically.

2. name
   - String with maximum length 50.
   - nullable=False prevents NULL values.

3. email
   - Stores the employee email address.
   - unique=True prevents duplicate values.
   - nullable=False prevents NULL values.

4. department
   - Stores the employee department.
   - Cannot be NULL.

5. city
   - Stores the employee city.
   - Cannot be NULL.

### Important Concepts

Primary Key:
Uniquely identifies each database record.

Unique Constraint:
Prevents duplicate values in a column.

nullable=False:
Prevents NULL values.

index=True:
Requests an index for efficient record lookup.

PostgreSQL already creates an index for primary keys.

---

## 6. dtos.py - Pydantic Validation

DTO stands for Data Transfer Object.

DTOs define the structure of data received and returned by the API.

### EmployeeRequest

Used when creating or updating employees.

Contains:

- name
- email
- department
- city

Validation:

- Name: 2 to 50 characters.
- Email: Valid email format.
- Department: Minimum 2 characters.
- City: Minimum 2 characters.

### BaseModel

Provides Pydantic validation, type checking, and data parsing.

### Field

Defines validation rules such as minimum and maximum length.

### EmailStr

Validates email address formatting.

### Why Is ID Missing?

Because PostgreSQL generates the employee ID automatically.

### EmployeeResponse

Defines the data returned by the API.

Contains:

- id
- name
- email
- department
- city

### ConfigDict(from_attributes=True)

Allows Pydantic to read values from SQLAlchemy ORM objects.

For example, it reads employee.id and employee.name and converts them into the response structure.

### DeleteResponse

Defines the response after deleting an employee.

Contains:

- message
- employee_id

### Difference Between Model and DTO

Model:
Defines how data is stored in PostgreSQL.

DTO:
Defines how data is validated and transferred through the API.

---

## 7. main.py - FastAPI Application

This file initializes the FastAPI application.

Unlike the previous implementation, main.py no longer contains CRUD operations.

### Responsibilities

1. Import FastAPI.
2. Import the database engine and Base.
3. Import the Employee model.
4. Create missing database tables.
5. Initialize the FastAPI application.
6. Register employee routes.

### Base.metadata.create_all(bind=engine)

Creates database tables based on registered SQLAlchemy models if they do not already exist.

It does not create the PostgreSQL database itself or modify existing table structures.

### app = FastAPI()

Creates the FastAPI application.

The title, description, and version appear in Swagger UI.

### app.include_router(employee_routes)

Registers the employee router with the FastAPI application.

This makes the employee endpoints available.

### Why Is main.py Smaller Now?

Previously, main.py contained all CRUD operations.

Now, responsibilities are separated:

- main.py initializes the application.
- router.py handles API endpoints.
- controller.py performs database operations.

This improves code organization.

---

## 8. router.py - API Routing

The router defines the API endpoints.

It receives incoming HTTP requests and forwards them to controller functions.

### APIRouter

APIRouter allows related endpoints to be grouped together.

Example:

employee_routes = APIRouter(
    prefix="/employees",
    tags=["Employees"]
)

### prefix="/employees"

Automatically adds /employees to all routes.

For example:

@employee_routes.get("/{employee_id}")

Creates:

GET /employees/{employee_id}

### tags=["Employees"]

Groups employee endpoints under the Employees section in Swagger UI.

### Depends(get_db)

Provides a database session to the endpoint.

### response_model

Defines the expected response structure.

FastAPI uses the response model to validate and serialize returned data.

### status_code

Defines the HTTP status code returned when an operation succeeds.

### Router and Controller Connection

Example:

return controller.get_all_employees(db)

The router calls the controller function and returns its result.

The router does not directly execute database queries.

---

## 9. controller.py - CRUD and Database Logic

The controller contains the actual database operations.

It communicates with PostgreSQL using SQLAlchemy ORM.

### Responsibilities

- Retrieve employee records.
- Search employees by ID.
- Create new employees.
- Update existing employees.
- Delete employees.
- Check duplicate email addresses.
- Handle database exceptions.
- Commit and roll back transactions.

### Why Use a Controller?

Separating database operations from API endpoints makes the code easier to maintain.

The router handles HTTP requests.

The controller handles application logic and database operations.

---

## 10. GET - Retrieve All Employees

Endpoint: GET /employees

Purpose: Retrieve every employee from PostgreSQL.

### Execution Flow

1. Client sends a GET request.
2. router.py receives the request.
3. Depends(get_db) provides a database session.
4. Router calls controller.get_all_employees(db).
5. Controller executes db.query(Employee).all().
6. SQLAlchemy retrieves employee records.
7. Controller returns Employee ORM objects.
8. EmployeeResponse validates and serializes the response.
9. FastAPI returns the employee list.

### Important Method

all():
Retrieves all matching database records.

Equivalent SQL:

SELECT * FROM employees;

Status Code: 200 OK

If no employees exist, an empty list is returned.

---

## 11. GET - Retrieve Employee by ID

Endpoint: GET /employees/{employee_id}

Purpose: Retrieve a specific employee.

### Execution Flow

1. Client provides an employee ID.
2. FastAPI validates the ID as an integer.
3. Router calls the controller.
4. Controller queries the Employee table.
5. filter(Employee.id == employee_id) searches for the matching record.
6. first() returns the first matching employee or None.
7. If found, employee details are returned.
8. If not found, HTTPException returns 404.

### Important Methods

filter():
Applies conditions to database queries.

first():
Returns one matching record or None.

### Status Codes

- 200: Employee found.
- 404: Employee does not exist.
- 422: Invalid employee ID format.

---

## 12. POST - Add Employee

Endpoint: POST /employees

Purpose: Insert a new employee into PostgreSQL.

### Execution Flow

1. Client submits employee details.
2. router.py receives the POST request.
3. EmployeeRequest validates the information.
4. Depends(get_db) provides a database session.
5. Router calls controller.add_employee().
6. Controller checks whether the email already exists.
7. If duplicate, HTTP 409 is returned.
8. model_dump() converts the request into a dictionary.
9. Employee(**data) creates a SQLAlchemy Employee object.
10. db.add() registers the employee for insertion.
11. db.commit() saves the transaction.
12. db.refresh() reloads database values.
13. EmployeeResponse structures the response.
14. FastAPI returns the employee with the generated ID.

### model_dump()

Converts a Pydantic object into a dictionary.

Example:

data = employee.model_dump()

### Employee(**data)

Creates a SQLAlchemy Employee object using dictionary values.

Example:

new_employee = Employee(**data)

The ** operator unpacks dictionary values into keyword arguments.

### Important Database Methods

db.add():
Registers an object for insertion.

db.commit():
Commits the transaction.

db.refresh():
Reloads the object's current values from PostgreSQL.

### Status Codes

- 201: Employee created.
- 409: Duplicate email.
- 422: Invalid request data.
- 500: Database operation failure.

---

## 13. PUT - Update Employee

Endpoint: PUT /employees/{employee_id}

Purpose: Update an existing employee.

### Execution Flow

1. Client provides employee ID and updated information.
2. EmployeeRequest validates the updated data.
3. Router calls controller.update_employee().
4. Controller searches for the employee.
5. If not found, HTTP 404 is returned.
6. Application checks whether another employee uses the updated email.
7. If duplicate, HTTP 409 is returned.
8. model_dump() converts updated data into a dictionary.
9. setattr() updates the employee attributes.
10. db.add() registers the ORM object with the session.
11. db.commit() saves the changes.
12. db.refresh() reloads updated values.
13. FastAPI returns the updated employee.

### Why Employee.id != employee_id?

Suppose employee 1 already uses rahul@gmail.com.

When updating employee 1, the application should allow the same email.

Therefore, the duplicate check excludes the current employee and checks only other employees.

### model_dump() and setattr()

Example:

data = updated_employee.model_dump()

for field, value in data.items():
    setattr(employee, field, value)

### How Does setattr() Work?

setattr() dynamically assigns values to object attributes.

For example:

setattr(employee, "name", "Rahul")

is equivalent to:

employee.name = "Rahul"

Using a loop avoids manually updating each field.

### Why db.add(employee)?

It ensures the employee object is associated with the database session.

For an employee already retrieved using the same session, SQLAlchemy tracks changes automatically, so calling db.add() again is generally unnecessary.

### Important Point

PUT requires all four EmployeeRequest fields because the endpoint performs a full update.

### Status Codes

- 200: Updated successfully.
- 404: Employee not found.
- 409: Duplicate email.
- 422: Invalid request.
- 500: Database failure.

---

## 14. DELETE - Remove Employee

Endpoint: DELETE /employees/{employee_id}

Purpose: Delete an employee from PostgreSQL.

### Execution Flow

1. Client provides an employee ID.
2. router.py receives the DELETE request.
3. Router calls controller.delete_employee().
4. Controller searches for the employee.
5. If not found, HTTP 404 is returned.
6. db.delete(employee) marks the employee for deletion.
7. db.commit() commits the transaction.
8. PostgreSQL removes the record.
9. DeleteResponse returns a success message and employee ID.

### Important Methods

db.delete():
Marks an ORM object for deletion.

db.commit():
Commits the transaction.

### Status Codes

- 200: Deleted successfully.
- 404: Employee not found.
- 500: Database error.

---

## 15. Database Exception Handling

The application uses:

- try
- except
- IntegrityError
- SQLAlchemyError
- rollback()
- HTTPException

### try

Contains database operations that might fail.

### except IntegrityError

Handles database integrity constraint violations.

Example:
Inserting an email that already exists.

The application handles duplicate-email conflicts by returning HTTP 409.

IntegrityError may also represent other constraint violations.

### except SQLAlchemyError

Handles other SQLAlchemy errors, including certain connection, query, and transaction failures.

The API returns HTTP 500 for handled database failures.

### Why IntegrityError Comes First

IntegrityError is a subclass of SQLAlchemyError.

Therefore, the specific exception must be handled before the general exception.

### db.rollback()

Rolls back the current transaction when a database operation fails.

Example:

1. Application attempts to insert a duplicate email.
2. PostgreSQL rejects the insertion.
3. SQLAlchemy raises IntegrityError.
4. db.rollback() rolls back the failed transaction.
5. FastAPI returns HTTP 409.

Rollback cannot undo an already committed transaction.

### HTTPException

Used to return meaningful HTTP error responses.

- 404: Employee not found.
- 409: Duplicate record conflict.
- 500: Database operation failure.

---

## 16. Dependency Injection

The API endpoints use Depends(get_db).

This is called dependency injection.

Instead of manually creating database sessions in every function, FastAPI provides them automatically.

### Execution Flow

1. FastAPI receives a request.
2. It calls get_db().
3. A database session is created.
4. The session is passed to the router function.
5. The router passes the session to the controller.
6. The controller performs database operations.
7. The session is closed during dependency cleanup.

### Benefits

- Avoids repeated code.
- Improves reusability.
- Manages database sessions consistently.
- Separates database configuration from API logic.

---

## 17. Database Transactions

A transaction is a unit of database work.

### commit()

Commits database changes.

Used in:

- POST
- PUT
- DELETE

### rollback()

Cancels uncommitted changes after a failure.

### refresh()

Reloads an ORM object's values from the database.

### Difference

- add(): Registers an object with the session.
- commit(): Commits database changes.
- refresh(): Reloads database values.
- rollback(): Rolls back the current transaction.
- delete(): Marks an object for deletion.

---

## 18. SQLAlchemy ORM and SQL Queries

ORM stands for Object Relational Mapping.

It allows Python objects to represent database records.

### CRUD Mapping

SELECT:

db.query(Employee).all()

INSERT:

db.add(new_employee)
db.commit()

UPDATE:

setattr(employee, field, value)
db.commit()

DELETE:

db.delete(employee)
db.commit()

SQLAlchemy generates the corresponding SQL operations.

---

## 19. Complete Application Execution Flow

### Application Startup

1. Python loads main.py.
2. Database configuration is imported from settings.py.
3. Environment variables are loaded.
4. SQLAlchemy engine is created in db.py.
5. LocalSession and Base are initialized.
6. Employee model is registered.
7. create_all() creates missing tables.
8. FastAPI application is initialized.
9. Employee router is registered.
10. API endpoints become available.

### Example: Adding an Employee

1. User opens Swagger UI.
2. User submits employee details.
3. FastAPI receives the POST request.
4. Pydantic validates the request.
5. get_db() provides a database session.
6. router.py calls controller.add_employee().
7. Controller checks for duplicate emails.
8. model_dump() converts request data into a dictionary.
9. Employee(**data) creates an ORM object.
10. db.add() registers the employee.
11. db.commit() saves the transaction.
12. db.refresh() reloads database-generated values.
13. EmployeeResponse validates the response.
14. FastAPI returns HTTP 201.
15. Database session is closed.

### Request Flow

Swagger UI
    ↓
FastAPI Application (main.py)
    ↓
Employee Router (router.py)
    ↓
Pydantic Request Validation (dtos.py)
    ↓
Employee Controller (controller.py)
    ↓
SQLAlchemy Model (models.py)
    ↓
Database Session (db.py)
    ↓
PostgreSQL Database

Note: FastAPI performs request validation and resolves
dependencies before executing the router function.

### Response Flow

PostgreSQL Database
    ↓
SQLAlchemy ORM Object
    ↓
Controller
    ↓
Router
    ↓
Pydantic Response Model
    ↓
FastAPI
    ↓
Swagger UI

---

## 20. Swagger UI Testing

### Install Dependencies

pip install -r requirements.txt

### Start the Server

uvicorn main:app --reload

### Open Swagger UI

http://127.0.0.1:8000/docs

### Test Cases

| Test Case | Expected Status |
|-----------|-----------------|
| Add valid employee | 201 |
| Add duplicate email | 409 |
| Add invalid email | 422 |
| Get all employees | 200 |
| Get existing employee | 200 |
| Get nonexistent employee | 404 |
| Update employee | 200 |
| Update duplicate email | 409 |
| Delete employee | 200 |
| Delete nonexistent employee | 404 |

### Example Request Body

{
    "name": "Rahul Kumar",
    "email": "rahul@example.com",
    "department": "IT",
    "city": "Mumbai"
}

### Example Successful Response

{
    "id": 1,
    "name": "Rahul Kumar",
    "email": "rahul@example.com",
    "department": "IT",
    "city": "Mumbai"
}

The actual employee ID depends on the records in PostgreSQL.

---

## 21. Important Concepts Summary

| Concept | Purpose |
|---------|---------|
| FastAPI | Creates REST API endpoints |
| APIRouter | Groups related API routes |
| Controller | Contains database and CRUD logic |
| BaseSettings | Loads application configuration |
| SettingsConfigDict | Configures environment settings |
| Engine | Manages database connectivity |
| LocalSession | Creates database sessions |
| Base | Parent class for ORM models |
| Model | Defines database table structure |
| DTO | Defines request and response data |
| Depends | Provides dependencies automatically |
| yield | Supports dependency cleanup |
| query() | Constructs a database query |
| filter() | Applies query conditions |
| first() | Retrieves one matching record |
| all() | Retrieves all matching records |
| model_dump() | Converts a Pydantic model to a dictionary |
| **data | Unpacks dictionary values |
| setattr() | Dynamically updates object attributes |
| add() | Registers an ORM object with the session |
| commit() | Commits database changes |
| refresh() | Reloads object values |
| delete() | Marks a record for deletion |
| rollback() | Rolls back a transaction |
| IntegrityError | Handles integrity constraint violations |
| SQLAlchemyError | Handles SQLAlchemy exceptions |
| HTTPException | Returns HTTP errors |

---

## 22. Key Learnings

Through this project, I learned:

1. How to connect FastAPI with PostgreSQL.
2. How SQLAlchemy engines and sessions work.
3. How to create database models and map them to tables.
4. How to implement CRUD operations using SQLAlchemy ORM.
5. How to validate request data using Pydantic.
6. How to prevent duplicate employee records.
7. How to handle HTTP and database exceptions.
8. How commit, rollback, and refresh work.
9. How dependency injection manages database sessions.
10. How to organize FastAPI projects using modular architecture.
11. How to separate API routes from database operations.
12. How to configure database connections using BaseSettings.
13. How to use model_dump() to convert Pydantic objects into dictionaries.
14. How to use setattr() for dynamic updates.
15. How to register routers using app.include_router().
16. How to test REST API endpoints using Swagger UI.

---

## 23. Final Understanding

The Employee Management API follows a modular architecture.

FastAPI handles HTTP requests.

router.py defines the API endpoints and forwards requests to controller functions.

controller.py contains the CRUD operations and database logic.

dtos.py validates incoming data and structures outgoing responses.

models.py defines the Employee database table.

db.py manages SQLAlchemy database connections and sessions.

settings.py manages environment-based configuration.

PostgreSQL permanently stores employee records.

Together, these components create a structured, database-backed Employee Management REST API.

### Overall Architecture

main.py
    ↓
router.py
    ↓
controller.py
    ↓
models.py
    ↓
db.py
    ↓
PostgreSQL

This architecture separates responsibilities and makes the application easier to maintain, test, and extend.