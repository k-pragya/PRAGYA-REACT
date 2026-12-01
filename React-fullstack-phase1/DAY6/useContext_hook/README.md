# 2. useContext Hook

## Introduction

The `useContext` Hook is a built-in React Hook that allows components to access and consume data stored inside a Context.

While the Context API creates a mechanism for sharing data across components, the `useContext` Hook is used to retrieve and use that shared data.

Without `useContext`, components would not be able to access the values provided by a Context Provider.

---

## Why use useContext?

In large React applications, multiple components often require access to the same data.

For example, in an Employee Directory Application, the following components may need employee information:

- EmployeeForm
- EmployeeList
- EmployeeCard

Passing employee data through props to every component can become difficult to manage.

The `useContext` Hook provides a simple way to access shared data directly from Context.

---

## Creating Context Providers

A Context Provider is responsible for supplying data to all components wrapped inside it.

The Provider acts as a central source of information for the application.

### Flow

```text
EmployeeProvider
        │
        ▼
      App
        │
 ┌──────┼──────┐
 │      │      │
 ▼      ▼      ▼

Form   List   Card
```

All child components receive access to the same shared data.

---

## Accessing Shared State

The `useContext` Hook allows components to consume values stored in Context.

Instead of receiving data through props, components can directly retrieve shared state.

### Traditional Approach

```text
App
 ↓
EmployeeList
 ↓
EmployeeCard
```

Data must pass through every component.

---

### useContext Approach

```text
EmployeeContext
      │
      ├── EmployeeForm
      ├── EmployeeList
      └── EmployeeCard
```

Each component accesses the Context directly.

---

## How useContext Works

The process follows three steps:

### Step 1

Create Context

```text
EmployeeContext
```

---

### Step 2

Provide Context

```text
EmployeeProvider
```

wraps the application.

---

### Step 3

Consume Context

Components use the `useContext` Hook to access:

- Employee Data
- Shared Functions
- Application State

---

## Benefits of useContext

### Eliminates Excessive Prop Passing

Components access data directly without depending on multiple parent components.

---

### Improves Code Readability

Reduces the amount of repetitive prop passing and makes components easier to understand.

---

### Simplifies Data Sharing

Multiple components can access the same source of data.

---

### Enhances Maintainability

Changes made in a central location are immediately available across all consuming components.

---

## Hands-On Implementation

### Objective

Use the `useContext` Hook to access and manage employee information throughout the Employee Directory Application.

---

### Activities Performed

#### Access Employee Data

EmployeeList retrieves employee information directly from Employee Context.

---

#### Access Employee Actions

EmployeeForm accesses functions used to add employees.

EmployeeCard accesses functions used to update and delete employees.

---

#### Display Shared Information

Multiple components consume the same employee data without receiving props from parent components.

---

## Application Flow

```text
EmployeeProvider
        │
        ▼
   EmployeeContext
        │
 ┌──────┼──────┐
 │      │      │
 ▼      ▼      ▼

Form   List   Card
        │
        ▼
   useContext
        │
        ▼
 Shared Employee Data
```

---

## Advantages Achieved

- Direct access to shared state
- Reduced prop drilling
- Cleaner component hierarchy
- Better code organization
- Easier maintenance
- Improved scalability

---

## useContext in Employee Directory

In this project, the `useContext` Hook is used to:

- Access employee information
- Display employee details
- Add new employees
- Update existing employees
- Delete employees
- Share state across multiple components

All employee-related components communicate through a single Context rather than relying on props.

---

## Conclusion

The `useContext` Hook provides a convenient way to consume shared state within React applications. By using `useContext` in the Employee Directory Application, components can directly access employee data and actions stored in Context, resulting in cleaner code, improved maintainability, and reduced dependency on prop passing.

---

## Learning Outcomes

After completing this module, I was able to:

- Understand the purpose of the useContext Hook
- Access shared state using Context
- Consume data from Context Providers
- Eliminate unnecessary prop passing
- Improve component communication
- Build scalable React applications using Context and useContext