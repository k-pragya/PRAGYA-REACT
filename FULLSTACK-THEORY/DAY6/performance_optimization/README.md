# 4. React Performance Optimization

## Introduction

As React applications grow, performance becomes increasingly important. An application may work correctly but still perform poorly if components render more often than necessary.

Every time state or props change, React re-renders components to update the user interface. While this behavior is essential for keeping the UI in sync with data, excessive and unnecessary re-renders can negatively impact performance.

React provides several optimization techniques that help minimize unnecessary rendering and improve application efficiency. In this module, we explore React.memo, useMemo, and useCallback and apply them to the Employee Directory Application.

---

## What Causes Re-renders?

A React component re-renders whenever:

### State Changes

When a component's state changes, React re-renders that component.

Example:

```text
Search Input Changes
       │
       ▼
Component Re-renders
```

---

### Props Change

When a component receives new props, React re-renders that component.

Example:

```text
Parent Component
       │
       ▼
Updated Props
       │
       ▼
Child Component Re-renders
```

---

### Parent Component Re-renders

When a parent component re-renders, its child components also re-render by default.

Example:

```text
App Re-renders
      │
      ▼
EmployeeList Re-renders
      │
      ▼
EmployeeCard Re-renders
```

Even if employee information has not changed, child components may still render again.

---

## Performance Challenges

Consider an Employee Directory with hundreds of employee records.

Every time a user:

- Searches for an employee
- Adds an employee
- Updates an employee
- Deletes an employee

React may unnecessarily re-render large portions of the application.

This can result in:

- Slower UI updates
- Increased processing time
- Poor user experience

---

## React.memo

### What is React.memo?

React.memo is a Higher Order Component (HOC) used to prevent unnecessary component re-rendering.

It memorizes the previously rendered output and only re-renders a component when its props change.

---

### Why Use React.memo?

Without memoization:

```text
Search Updates
      │
      ▼
EmployeeList Re-renders
      │
      ▼
All Employee Cards Re-render
```

Even unchanged employee cards are rendered again.

---

### With React.memo

```text
Search Updates
      │
      ▼
EmployeeList Re-renders
      │
      ▼
Only Updated Employee Cards Render
```

Unchanged employee cards reuse their previous render output.

---

### Benefits

- Reduced Rendering
- Faster User Interface
- Better Performance
- Improved Scalability

---

## useMemo

### What is useMemo?

useMemo is a React Hook used to cache expensive calculations and reuse previously computed values.

It prevents recalculating values on every render.

---

### Why Use useMemo?

Consider employee search functionality.

Without useMemo:

```text
Component Re-renders
       │
       ▼
employees.filter()
runs again
```

Even when employee data has not changed.

---

### With useMemo

```text
Employees
+
Search Term
      │
      ▼
    useMemo
      │
      ▼
Filtered Employees
```

React recalculates only when:

- Employee Data Changes
- Search Text Changes

---

### Employee Directory Use Case

The employee list is filtered based on a search keyword.

Filtering large datasets repeatedly can be expensive.

useMemo stores the previously calculated filtered list and returns the cached value when dependencies remain unchanged.

---

### Benefits

- Improved Filtering Performance
- Reduced Computation
- Faster Rendering
- Better User Experience

---

## useCallback

### What is useCallback?

useCallback is a React Hook used to memoize functions.

It prevents React from creating a new function every time a component renders.

---

### Why Use useCallback?

Consider a delete function:

```text
handleDelete()
```

Without useCallback:

```text
Component Re-renders
        │
        ▼
New handleDelete Function Created
```

React treats it as a new function every time.

This can trigger child component re-renders even when nothing else changes.

---

### With useCallback

```text
Component Re-renders
        │
        ▼
Same Function Reference Reused
```

The function is recreated only when dependencies change.

---

### Employee Directory Use Case

The following actions benefit from useCallback:

- Add Employee
- Update Employee
- Delete Employee

By reusing function references, child components avoid unnecessary renders.

---

### Benefits

- Stable Function References
- Better React.memo Performance
- Reduced Rendering
- Improved Efficiency

---

## Hands-On Implementation

### Objective

Optimize the Employee Directory Application and reduce unnecessary rendering.

---

### Activities Performed

#### Employee Card Optimization

React.memo is applied to EmployeeCard components to prevent unnecessary rendering.

---

#### Search Optimization

useMemo is used to cache filtered employee results during search operations.

---

#### Function Optimization

useCallback is used to memoize employee action handlers such as:

- Add Employee
- Update Employee
- Delete Employee

---

## Performance Flow

```text
User Types Search Text
          │
          ▼
      useMemo
          │
          ▼
 Filtered Employees
          │
          ▼
    EmployeeList
          │
          ▼
     React.memo
          │
          ▼
 Only Required Cards Re-render
```

---

## Application Architecture

```text
Employee Directory

        │

 ┌──────┼──────┐
 │      │      │

 ▼      ▼      ▼

memo  useMemo useCallback

 │      │      │

 ▼      ▼      ▼

Less  Cached Stable
Render Data   Functions
```

---

## Advantages Achieved

- Faster Rendering
- Reduced Re-renders
- Improved Search Performance
- Better Application Scalability
- Optimized Employee Management
- Enhanced User Experience

---

## Conclusion

Performance optimization is an important part of building scalable React applications. Using React.memo, useMemo, and useCallback helps reduce unnecessary rendering, improve response times, and create a smoother user experience. By implementing these techniques in the Employee Directory Application, the application becomes more efficient and capable of handling larger datasets effectively.

---

## Learning Outcomes

After completing this module, I was able to:

- Identify causes of component re-renders
- Understand React rendering behavior
- Use React.memo effectively
- Implement useMemo for expensive calculations
- Implement useCallback for function optimization
- Optimize Employee List rendering
- Prevent unnecessary re-renders
- Improve overall React application performance