from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker , declarative_base
from src.utils.settings import settings

Base = declarative_base()

engine = create_engine(url=settings.DB_CONNECTION)

LocalSession = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def get_db():
    session = LocalSession()
    try:
        yield session
    finally:
        session.close() 


# An engine is SQLAlchemy's central interface for communicating with the database.

# A SQLAlchemy session is an object that manages database operations and tracks changes to ORM objects.
# sessionmaker creates a factory(LocalSession) that produces new SQLAlchemy sessions.
# Whenever you call LocalSession(), a new session object is created.

# autocommit=False mean SQLAlchemy does not automatically commit your pending changes. You explicitly save changes using db.commit().
# autoflush=False mean sending pending SQL changes to the database within the current transaction.
# bind=engine mean It associates the sessions created by LocalSession with your database engine.

# Base is the parent class used to define your database models.
# Because SQLAlchemy needs to recognize Employee as a database-mapped class.
# When Employee inherits from Base, SQLAlchemy can collect information , called table metadata.
# SQLAlchemy uses that metadata to map Python classes to database tables.

# get_db() function manages database sessions for your API requests.

# It performs three important operations.
# Step 1: Create a session
# LocalSession() creates a database session.
# Step 2: Provide the session
# The yield statement provides that session to the API endpoint.
# Step 3: Close the session
# The finally block closes the session after the endpoint finishes using it.

# use yield instead of return because 
# If you simply returned the session, the function would not automatically execute the cleanup code after the endpoint finishes.
# Using yield allows FastAPI to manage the dependency lifecycle.
# FastAPI obtains the session, passes it to the endpoint, and later executes the cleanup logic