
# 3. Database Models & CRUD Operations

## 3.1 Creating Database Models

A database model is a Python class representing a database table.

SQLAlchemy models define:
- Table name
- Column names
- Data types
- Primary keys
- Foreign keys
- Constraints

### Example Model Structure

Employee:
- id: Integer, Primary Key
- name: String
- email: String, Unique
- department: String
- city: String

### Important Data Types

- Integer: Whole numbers.
- String: Text values.
- Boolean: True or false.
- Date: Date values.
- DateTime: Date and time.
- Float: Floating-point numbers.
- Numeric: Exact numeric values.

### Column Properties

primary_key=True:
Defines a primary key.

nullable=False:
Prevents NULL values.

unique=True:
Enforces uniqueness.

index=True:
Requests a database index.

---

## 3.2 Table Mapping Using SQLAlchemy

Table mapping connects a Python class to a database table.

### Declarative Mapping

SQLAlchemy uses a declarative Base class to define ORM models.

### __tablename__

Specifies the database table name.

### Column()

Defines a table column and its properties.

### Base.metadata

Stores information about registered database tables.

### Base.metadata.create_all()

Creates missing tables based on model definitions.

Important:
- Creates tables if they do not exist.
- Does not create the PostgreSQL database itself.
- Does not automatically modify existing table structures.

Database migrations can be managed using Alembic.

### ORM Mapping Example

Employee Python Class
        ↓
employees Database Table

Employee Object
        ↓
Employee Database Record

---

## 3.3 CRUD Operations

CRUD stands for:

C - Create
R - Read
U - Update
D - Delete

These are the fundamental database operations.

### CREATE

Adds new records.

Important Methods:

db.add():
Registers an object for insertion.

db.commit():
Commits the transaction.

db.refresh():
Reloads database values.

Equivalent SQL:
INSERT

### READ

Retrieves database records.

Important Methods:

db.query():
Constructs a query.

filter():
Applies query conditions.

first():
Returns the first matching record or None.

all():
Returns all matching records.

Equivalent SQL:
SELECT

### UPDATE

Modifies existing records.

Process:
1. Retrieve the record.
2. Modify object attributes.
3. Commit the transaction.
4. Refresh the object if necessary.

Equivalent SQL:
UPDATE

### DELETE

Removes records.

db.delete():
Marks an object for deletion.

db.commit():
Commits the deletion.

Equivalent SQL:
DELETE

### CRUD and HTTP Methods

| CRUD | HTTP Method | SQL |
|------|-------------|-----|
| Create | POST | INSERT |
| Read | GET | SELECT |
| Update | PUT/PATCH | UPDATE |
| Delete | DELETE | DELETE |

PUT generally performs a full update.

PATCH is commonly used for partial updates.

---

## 3.4 Database Transactions

A transaction is a group of database operations treated as one logical unit.

Transactions help maintain data consistency.

### ACID Properties

Atomicity:
All operations in a transaction succeed together or are rolled back.

Consistency:
Transactions preserve database constraints.

Isolation:
Concurrent transactions are controlled according to the database isolation level.

Durability:
Committed changes remain stored.

### commit()

Permanently saves the current transaction.

### rollback()

Cancels uncommitted changes in the current transaction.

### refresh()

Reloads an object's values from the database.

### Transaction Flow

1. Database operation begins.
2. SQLAlchemy performs changes.
3. If successful, commit() saves the transaction.
4. If an error occurs, rollback() cancels uncommitted changes.

### Important Differences

- add(): Registers an object for insertion.
- commit(): Commits the transaction.
- refresh(): Reloads database values.
- rollback(): Rolls back the transaction.
- delete(): Marks an object for deletion.

### Key Learning

SQLAlchemy models represent database tables.

ORM methods perform CRUD operations, while transactions ensure database changes are committed or rolled back appropriately.