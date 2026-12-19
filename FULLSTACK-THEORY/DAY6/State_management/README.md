# 1. React State Management

## Introduction

State is one of the most important concepts in React. It represents the data that determines how a component behaves and what is displayed on the screen.

In a small application, managing state is straightforward. However, as applications grow, multiple components often need access to the same data. Managing and sharing state efficiently becomes a challenge.

In this module, we explore different approaches to state management in React and understand how the Context API helps in sharing data across components while avoiding unnecessary prop passing.

---

## Local State vs Global State

### Local State

Local state is managed and used within a single component. It is typically created using the `useState` hook and is not accessible by other components directly.

### Characteristics

- Component-specific
- Easy to manage
- Suitable for simple UI interactions
- Cannot be shared directly with other components

### Examples

- Form input values
- Toggle buttons
- Modal visibility
- Counter values

### Example Scenario

A search bar component stores the search term entered by the user. Since only the search bar needs this value, local state is sufficient.

---

### Global State

Global state is data that needs to be accessed by multiple components throughout the application.

### Characteristics

- Shared among components
- Centralized data management
- Reduces duplicate state
- Improves consistency

### Examples

- Employee information
- User details
- Authentication data
- Theme preferences

### Example Scenario

In an Employee Directory application, multiple components need employee data:

- Employee List
- Employee Card
- Employee Form

Instead of maintaining separate copies of employee information, a shared global state can be used.

---

## State Management Challenges

As React applications become larger, managing state becomes more complex.

### Common Challenges

### 1. Data Sharing

Multiple components may require access to the same data.

### 2. State Synchronization

Updates made in one component must be reflected everywhere.

### 3. Code Maintainability

Repeated state logic increases complexity and makes debugging harder.

### 4. Prop Drilling

Data often needs to pass through several intermediate components before reaching the component that actually requires it.

---

## Understanding Prop Drilling

Prop drilling occurs when props are passed through multiple levels of components even though intermediate components do not use them.

### Example

Without Context API:

```text
App
 │
 ▼
EmployeeList
 │
 ▼
EmployeeCard
```

Employee data must travel through every level.

```text
App
   ↓
EmployeeList
   ↓
EmployeeCard
```

Although EmployeeList may not directly need the employee data, it still receives and forwards the props.

### Problems

- Increased code complexity
- Reduced readability
- Difficult maintenance
- Tight component coupling

---

## Context API Introduction

React provides the Context API to solve the problem of prop drilling.

The Context API allows data to be shared directly between components without manually passing props through every level of the component hierarchy.

### Benefits of Context API

- Centralized data management
- Reduced prop drilling
- Cleaner component structure
- Better scalability
- Easier maintenance

---

## Creating Context

Context is created using React's `createContext()` function.

The created context acts as a container that stores shared application data.

Example:

```text
EmployeeContext
```

This context becomes responsible for employee-related data.

---

## Context Provider

A Provider supplies data to all components wrapped inside it.

### Flow

```text
EmployeeProvider

        │

        ▼

Application Components
```

All child components gain access to the shared employee data.

---

## Consuming Context

Once a Provider is created, components can consume the shared data directly without receiving props from parent components.

### Flow

```text
EmployeeContext
        │
        ▼
EmployeeList
EmployeeCard
EmployeeForm
```

Each component can access the same source of employee data.

---
