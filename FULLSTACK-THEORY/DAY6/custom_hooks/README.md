# 5. Custom Hooks

## Introduction

React provides built-in Hooks such as useState, useEffect, useContext, and useReducer for managing state and side effects. However, many applications contain logic that needs to be reused across multiple components.

Custom Hooks allow developers to extract and reuse component logic while keeping code clean, modular, and maintainable.

A Custom Hook is simply a JavaScript function that uses one or more React Hooks and follows React's hook naming conventions.

Using Custom Hooks helps reduce code duplication and improves the overall structure of an application.

---

## What are Custom Hooks?

Custom Hooks are reusable functions that encapsulate stateful logic and React Hook functionality.

They allow developers to share logic across multiple components without repeating code.

### Advantages

- Reusable Logic
- Cleaner Components
- Better Maintainability
- Improved Readability
- Separation of Concerns

---

## Reusing Logic Across Components

In many React applications, multiple components perform similar operations.

Examples:

- Fetching API Data
- Managing Local Storage
- Handling Form Inputs
- Tracking Window Size

Instead of rewriting the same logic repeatedly, Custom Hooks allow the logic to be written once and reused everywhere.

---

## Why Use Custom Hooks?

Without Custom Hooks:

```text
Component A
 └── Fetch API Logic

Component B
 └── Fetch API Logic

Component C
 └── Fetch API Logic
```

The same logic is duplicated across components.

---

### With Custom Hooks

```text
useFetch

     │
     ├── Component A
     ├── Component B
     └── Component C
```

A single reusable hook handles the shared functionality.

---

## Hook Naming Convention

Custom Hooks must always start with the word:

```text
use
```

Examples:

```text
useFetch
useLocalStorage
useTheme
useEmployee
useForm
```

---

### Invalid Names

```text
fetchData
localStorageHandler
themeHook
```

These are not recognized as React Hooks.

---

## Benefits of Naming Convention

- Identifies React Hooks easily
- Follows React Standards
- Supports React Hook Rules
- Improves Code Consistency

---

## Hands-On Implementation

### Objective

Create reusable Custom Hooks for the Employee Directory Application.

---

## useFetch Hook

### Purpose

The useFetch Hook is used to retrieve employee data from an external API.

Instead of writing API logic inside components, all fetching functionality is centralized inside a reusable hook.

---

### Responsibilities

- Fetch Data
- Manage Loading State
- Manage Error State
- Return Response Data

---

### Flow

```text
Component
     │
     ▼

 useFetch
     │
     ▼

 API Request
     │
     ▼

 Response Data
```

---

### Benefits

- Reusable API Logic
- Cleaner Components
- Reduced Duplication
- Easier Maintenance

---

## useLocalStorage Hook

### Purpose

The useLocalStorage Hook manages data persistence inside the browser's local storage.

It allows data to remain available even after the page is refreshed.

---

### Use Cases

- Theme Preferences
- User Information
- Saved Settings
- Cached Data

---

### Flow

```text
User Action
      │
      ▼

useLocalStorage
      │
      ▼

Browser Local Storage
      │
      ▼

Persistent Data
```

---

### Benefits

- Data Persistence
- Cleaner Components
- Reusable Storage Logic
- Improved User Experience

---

## Application Architecture

```text
Employee Directory

        │

 ┌──────┼──────┐
 │             │

 ▼             ▼

useFetch   useLocalStorage

 │             │

 ▼             ▼

API Data   Theme / Preferences
```

---

## Advantages Achieved

- Reusable API Logic
- Reusable Storage Logic
- Modular Architecture
- Cleaner Components
- Better Maintainability

---

## Conclusion

Custom Hooks provide a powerful mechanism for extracting and reusing logic across React applications. By implementing useFetch and useLocalStorage, the Employee Directory Application becomes more modular, scalable, and maintainable while reducing code duplication.

---

## Learning Outcomes

After completing this module, I was able to:

- Understand Custom Hooks
- Reuse Logic Across Components
- Follow Hook Naming Conventions
- Create useFetch Hook
- Create useLocalStorage Hook
- Build Reusable React Logic
- Improve Application Maintainability