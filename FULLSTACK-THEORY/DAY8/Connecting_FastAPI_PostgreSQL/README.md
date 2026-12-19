# 2. Connecting FastAPI with PostgreSQL

## 2.1 Database Connectivity

Database connectivity means establishing communication between an application and a database.

FastAPI handles HTTP requests, PostgreSQL stores information, and SQLAlchemy manages database interactions.

### Basic Flow

FastAPI
   ↓
SQLAlchemy
   ↓
PostgreSQL

### Database Connection URL

A connection URL contains:
- Database type
- Username
- Password
- Host
- Port
- Database name

Example:

postgresql://username:password@localhost:5432/employee_db

### create_engine()

Creates a SQLAlchemy engine.

The engine:
- Manages database connectivity.
- Maintains database connection configuration.
- Supports connection pooling.
- Provides connections for database operations.

Creating an engine does not necessarily open a database connection immediately.

### Environment Variables

Database credentials should be stored in environment variables.

load_dotenv():
Loads variables from a .env file.

os.getenv():
Retrieves environment variable values.

This keeps credentials separate from application source code.

---

## 2.2 SQLAlchemy ORM Basics

SQLAlchemy is a Python library used to communicate with relational databases.

ORM stands for Object Relational Mapping.

It maps Python classes to database tables and Python objects to database records.

### ORM Mapping

- Python Class → Database Table
- Class Attribute → Table Column
- Python Object → Database Record
- Object Modification → Database Update

### Without ORM

Developers write SQL directly.

Example:

SELECT * FROM employees;

### With ORM

Developers use Python models.

Example:

db.query(Employee).all()

SQLAlchemy generates and executes the corresponding SQL.

### Important Components

Engine:
Manages database connectivity.

Base:
Parent class used to define ORM models.

Model:
Represents a database table.

Column:
Defines a database column.

Session:
Manages ORM objects, queries, and transactions.

### Advantages of ORM
- Reduces repetitive SQL code.
- Makes database operations Python-friendly.
- Supports relationships between tables.
- Provides transaction management.
- Improves code organization.

---

## 2.3 Database Configuration & Sessions

### Database Configuration

Database configuration defines how an application communicates with PostgreSQL.

### create_engine()

Creates the SQLAlchemy engine.

### sessionmaker()

Creates a factory for generating database sessions.

### SessionLocal

A commonly used name for the session factory.

Calling SessionLocal() creates a database session.

### autocommit=False

Transactions are not automatically committed.

Changes must be explicitly committed.

### autoflush=False

Disables automatic flushing before certain operations.

Pending changes are still flushed when necessary during commit.

### bind=engine

Associates database sessions with the engine.

### declarative_base()

Creates the parent class for SQLAlchemy ORM models.

### Database Session

A session manages:
- Database queries.
- ORM objects.
- Pending changes.
- Transactions.

### Dependency Injection

FastAPI uses Depends() to provide required resources automatically.

Example:

Depends(get_db)

This provides a database session to an API endpoint.

### yield

Provides the session and allows cleanup afterward.

### finally

Ensures the database session is closed even when an error occurs.

### Session Lifecycle

1. FastAPI receives a request.
2. SessionLocal creates a session.
3. The session is passed to the endpoint.
4. Database operations execute.
5. The session is closed after use.

### Key Learning

The SQLAlchemy engine manages database connectivity, while sessions manage ORM operations and transactions.

FastAPI dependency injection helps provide and clean up database sessions efficiently.