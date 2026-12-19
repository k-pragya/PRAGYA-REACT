from sqlalchemy import Column, Integer, String
from src.utils.db import Base

class Employee(Base):
    __tablename__ = "employees"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(50), nullable=False)
    email = Column(String, unique=True, nullable=False)
    department = Column(String, nullable=False)
    city = Column(String, nullable=False)


# Base is the declarative base class you created in database.py.
# Inheriting from Base tells SQLAlchemy: "This Python class represents a database table."
# Without the correct ORM mapping, SQLAlchemy would not automatically treat your Employee class as a mapped database entity.

# difference between nullable=False and Pydantic validation
# Pydantic checks the incoming request before your endpoint processes it.
# PostgreSQL constraints protect the stored data at the database level.

# For example:
# Pydantic checks that the name contains at least two characters.
# Your database model checks that the name is not NULL and does not exceed the defined column length.
# These are two different layers of validation.