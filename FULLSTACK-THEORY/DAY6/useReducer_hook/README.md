# 3. useReducer Hook

## Introduction

As applications grow, state management becomes more complex. Managing multiple state updates using several `useState` hooks can make code difficult to understand and maintain.

React provides the `useReducer` Hook to handle complex state logic in a structured and predictable manner.

Instead of writing separate state update functions throughout the application, all state transitions are managed from a single reducer function.

This approach centralizes state management and makes applications easier to scale.

---

## Why useReducer?

The `useReducer` Hook is useful when:

- State contains multiple values
- State updates depend on previous state
- Multiple operations affect the same state
- Business logic becomes complex
- Better organization of state management is required

---

## Understanding the Problem

Consider an Employee Directory Application.

Employees can be:

- Added
- Updated
- Deleted

If `useState` is used, separate functions are often created for every operation.

Example:

```text
Add Employee Logic

Update Employee Logic

Delete Employee Logic
```

As the application grows, these functions become difficult to manage.

The `useReducer` Hook solves this problem by handling all state updates through a single centralized reducer function.

---

## What is a Reducer?

A reducer is a function that determines how state should change in response to a specific action.

The reducer receives:

### Current State

The existing data.

### Action

Information describing what operation should be performed.

### Return Value

A new updated state.

---

## Reducer Workflow

The state update process follows a predictable pattern.

```text
User Action
      │
      ▼

Dispatch Action
      │
      ▼

Reducer Function
      │
      ▼

New State
      │
      ▼

UI Re-render
```

This ensures that every state change passes through one central location.

---

## Understanding Actions

Actions describe what needs to happen.

An action typically contains:

```text
Type
Payload
```

The type identifies the operation and the payload contains the necessary data.

---

## Actions Used in Employee Directory

The Employee Directory Application uses the following actions:

### ADD_EMPLOYEE

Adds a new employee to the existing employee list.

---

### UPDATE_EMPLOYEE

Modifies information of an existing employee.

---

### DELETE_EMPLOYEE

Removes an employee from the list.

---

### SET_EMPLOYEES

Initializes or replaces employee data.

---

## State Flow in Employee Directory

### Adding an Employee

```text
Employee Form
      │
      ▼

ADD_EMPLOYEE
      │
      ▼

Reducer
      │
      ▼

Updated Employee List
      │
      ▼

UI Updates Automatically
```

---

### Updating an Employee

```text
Employee Card
      │
      ▼

UPDATE_EMPLOYEE
      │
      ▼

Reducer
      │
      ▼

Modified Employee Data
      │
      ▼

UI Updates Automatically
```

---

### Deleting an Employee

```text
Delete Button
      │
      ▼

DELETE_EMPLOYEE
      │
      ▼

Reducer
      │
      ▼

Updated Employee List
      │
      ▼

UI Updates Automatically
```

---

## useState vs useReducer

### useState

Best suited for:

- Simple state values
- Forms
- Toggles
- Small components

Advantages:

- Easy to learn
- Less code
- Suitable for basic state management

---

### useReducer

Best suited for:

- Complex application state
- Multiple related state updates
- Shared state management
- Large React applications

Advantages:

- Centralized logic
- Predictable state changes
- Better scalability
- Easier debugging

---

## Benefits of useReducer

### Centralized State Logic

All employee-related updates are handled in one place.

---

### Better Code Organization

State update logic is separated from UI components.

---

### Predictable Updates

Every state change follows the same dispatch → reducer → state update cycle.

---

### Scalability

New employee operations can be added easily without modifying multiple components.

---

## Hands-On Implementation

### Objective

Manage employee information using the `useReducer` Hook.

---

### Activities Performed

#### Create Employee Reducer

A reducer function was created to manage employee-related state transitions.

---

#### Define Actions

The following actions were implemented:

- ADD_EMPLOYEE
- UPDATE_EMPLOYEE
- DELETE_EMPLOYEE
- SET_EMPLOYEES

---

#### Dispatch Actions

Components dispatch actions whenever a user performs an operation.

Examples:

- Add Employee
- Update Employee
- Delete Employee

---

#### Centralize State Management

All employee operations are processed through the reducer instead of maintaining separate state update logic across components.

---

## Application Architecture

```text
Employee Components
          │
          ▼

      Dispatch
          │
          ▼

   Employee Reducer
          │
          ▼

      New State
          │
          ▼

      Re-render UI
```

---

## Advantages Achieved

- Centralized employee state management
- Clean separation of business logic
- Easier maintenance
- Predictable state updates
- Improved scalability
- Better application structure

---

## Conclusion

The `useReducer` Hook provides a powerful solution for managing complex application state. By implementing an Employee Reducer, all employee-related operations such as adding, updating, and deleting employees are managed from a single location. This improves maintainability, readability, and scalability of the Employee Directory Application.

---

## Learning Outcomes

After completing this module, I was able to:

- Understand the purpose of useReducer
- Create reducer functions
- Manage actions and state updates
- Differentiate between useState and useReducer
- Centralize application state management
- Implement Add, Update, and Delete operations using actions
- Build scalable React applications using reducers