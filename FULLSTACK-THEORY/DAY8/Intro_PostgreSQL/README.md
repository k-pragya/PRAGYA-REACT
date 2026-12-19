# 1. Introduction to PostgreSQL

## 1.1 PostgreSQL Fundamentals

PostgreSQL is an open-source Relational Database Management System (RDBMS) used to store, organize, and manage structured data.

It uses SQL (Structured Query Language) to perform database operations.

### Key Features
- Open-source and reliable.
- Stores data in tables containing rows and columns.
- Supports primary keys, foreign keys, and constraints.
- Supports complex SQL queries and relationships.
- Provides transaction management.
- Follows ACID properties for reliable transactions.

### Important Terms
- Database: Collection of organized data.
- Table: Stores data in rows and columns.
- Row: Represents one record.
- Column: Represents one attribute.
- Schema: Logical structure that organizes database objects.
- Query: SQL command used to interact with data.
- Constraint: Rule applied to database values.

---

## 1.2 Relational Database Concepts

A relational database stores information in tables that can be connected through relationships.

Example:

Employee Table:
- employee_id
- name
- department_id

Department Table:
- department_id
- department_name

Here, department_id connects the two tables.

### Types of Relationships

1. One-to-One
   - One record is associated with one record.
   - Example: One employee has one ID card.

2. One-to-Many
   - One record is associated with multiple records.
   - Example: One department has many employees.

3. Many-to-Many
   - Multiple records are associated with multiple records.
   - Example: Employees can work on multiple projects.
   - Usually implemented using a junction table.

### Advantages
- Reduces unnecessary data duplication.
- Maintains data consistency.
- Establishes relationships between tables.
- Makes data retrieval easier.

---

## 1.3 Tables, Primary Keys & Foreign Keys

### Table

A table stores related records in rows and columns.

### Primary Key

A primary key uniquely identifies each record.

Example:
employee_id = 101

Properties:
- Must be unique.
- Cannot be NULL.
- A table has one primary key, which can contain multiple columns.

### Foreign Key

A foreign key establishes a relationship between tables.

Example:
Employee.department_id references Department.department_id.

It maintains referential integrity between related records.

### Primary Key vs Foreign Key

| Primary Key | Foreign Key |
|-------------|-------------|
| Uniquely identifies records | Connects related records |
| Cannot contain NULL | Can contain NULL unless restricted |
| Must be unique | Can contain duplicate values |
| Enforces entity integrity | Enforces referential integrity |

### Other Constraints

- NOT NULL: Prevents NULL values.
- UNIQUE: Prevents duplicate values according to database uniqueness rules.
- CHECK: Validates values against a condition.
- DEFAULT: Assigns a default value.

---

## 1.4 SQL Queries

SQL is used to retrieve and manipulate relational database records.

### SELECT

Retrieves records.

SELECT * FROM employees;

Retrieves all employees.

SELECT * FROM employees WHERE id = 1;

Retrieves the employee with ID 1.

### INSERT

Adds new records.

INSERT INTO employees (name, email)
VALUES ('Rahul', 'rahul@gmail.com');

### UPDATE

Modifies existing records.

UPDATE employees
SET name = 'Aman'
WHERE id = 1;

### DELETE

Removes records.

DELETE FROM employees
WHERE id = 1;

### Important SQL Clauses

- WHERE: Filters records.
- ORDER BY: Sorts results.
- GROUP BY: Groups records.
- HAVING: Filters grouped results.
- LIMIT: Restricts returned rows.
- JOIN: Combines related records from tables.

### Key Learning

PostgreSQL manages relational data using tables, keys, constraints, and SQL queries.

Primary keys identify records, while foreign keys establish relationships between tables.