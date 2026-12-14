# Employee Directory Application

## 1. Project Overview

The Employee Directory Application is a React-based web application used to manage employee information.

It allows users to:
- View employee records
- Search employees by name, email, department, or city
- Filter employees by department and city
- Sort employees alphabetically
- Switch between Card View and Table View
- Add new employees
- Edit existing employee information
- Delete employees
- View individual employee details
- Store employee information in Local Storage
- Handle API errors and unexpected application errors

The application uses React, JavaScript, Tailwind CSS, React Router, Context API, useReducer, custom hooks, and REST API integration.

---

# 2. Technologies Used

| Technology | Purpose |
|---|---|
| React | Building the user interface |
| JavaScript | Application logic |
| Vite | React development environment |
| React Router | Navigation between pages |
| Tailwind CSS | Styling |
| Context API | Sharing employee data |
| useReducer | Managing employee state |
| useState | Managing local component state |
| useEffect | Handling side effects |
| useCallback | Memoizing function references |
| useMemo | Memoizing calculated values |
| Fetch API | Communicating with REST APIs |
| Local Storage | Saving employee information |
| DummyJSON | Mock employee API |

---

# 3. Project Setup

First, create a React project using Vite.

```bash
npm create vite@latest employee-directory
```

Select:
- React
- JavaScript

Navigate into the project:

```bash
cd employee-directory
```

Install dependencies:

```bash
npm install
```

Install React Router:

```bash
npm install react-router-dom
```

Install and configure Tailwind CSS according to the Vite setup.

Start the application:

```bash
npm run dev
```

---

# 4. Project Folder Structure

```text
src/
│
├── components/
│   ├── common/
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   └── Table.jsx
│   │
│   ├── EmployeeDirectory.jsx
│   ├── Navbar.jsx
│   ├── EmployeeCard.jsx
│   ├── EmployeeList.jsx
│   ├── EmployeeTable.jsx
│   ├── EmployeeForm.jsx
│   ├── SearchBar.jsx
│   └── ErrorBoundary.jsx
│
├── pages/
│   ├── HomePage.jsx
│   ├── EmployeeListPage.jsx
│   ├── AddEmployeePage.jsx
│   ├── EditEmployeePage.jsx
│   ├── EmployeeDetailsPage.jsx
│   └── NotFoundPage.jsx
│
├── context/
│   └── EmployeeContext.jsx
│
├── reducers/
│   └── employeeReducer.js
│
├── hooks/
│   └── useFetch.js
│
├── services/
│   └── employeeService.js
│
├── utils/
│   ├── storage.js
│   └── employeeValidation.js
│
├── App.jsx
├── main.jsx
└── index.css

.env
package.json
index.html
```

Note: SearchBar.jsx is available as a separate reusable component, but the final EmployeeListPage currently implements its search input directly.

---

# 5. Correct Order to Build the Application

We developed the application gradually rather than writing every file completely at the beginning.

## Phase 1: Basic React Setup

1. Create the React project.
2. Configure main.jsx.
3. Create App.jsx.
4. Create EmployeeDirectory.jsx.

## Phase 2: Routing

5. Create HomePage.jsx.
6. Configure the Home route.
7. Create EmployeeListPage.jsx.
8. Configure the Employees route.
9. Create Navbar.jsx.
10. Create AddEmployeePage.jsx.
11. Create EmployeeDetailsPage.jsx.
12. Create EditEmployeePage.jsx.
13. Create NotFoundPage.jsx.

## Phase 3: Employee Data

14. Configure the API URL.
15. Create employeeService.js.
16. Implement the GET API.
17. Create useFetch.js.
18. Create employeeReducer.js.
19. Create EmployeeContext.jsx.
20. Connect EmployeeProvider to EmployeeDirectory.jsx.

## Phase 4: Employee Display

21. Create EmployeeCard.jsx.
22. Create EmployeeList.jsx.
23. Create Table.jsx.
24. Create EmployeeTable.jsx.
25. Connect Card View and Table View.

## Phase 5: CRUD Operations

26. Create Button.jsx.
27. Create Input.jsx.
28. Create employeeValidation.js.
29. Implement POST, PUT, and DELETE API functions.
30. Add CRUD functions to EmployeeContext.
31. Create EmployeeForm.jsx.
32. Connect AddEmployeePage.
33. Connect EditEmployeePage.
34. Complete EmployeeDetailsPage.
35. Add Delete functionality to EmployeeCard.

## Phase 6: Additional Features

36. Implement search.
37. Implement department and city filters.
38. Implement sorting.
39. Implement Clear Filters.
40. Complete Home page statistics.
41. Create storage.js.
42. Integrate Local Storage into EmployeeContext.
43. Create ErrorBoundary.jsx.
44. Connect ErrorBoundary.
45. Complete styling.
46. Test the application.

---

# 6. Understanding the Application Execution Flow

When the application starts, the execution follows this sequence:

```text
index.html
    |
    v
main.jsx
    |
    v
App.jsx
    |
    v
EmployeeDirectory.jsx
    |
    v
BrowserRouter
    |
    v
EmployeeProvider
    |
    v
Navbar + Routes
    |
    v
Selected Page
```

### main.jsx

This is the entry point of the React application.

It finds the root element in index.html and renders the App component.

### App.jsx

App imports and renders EmployeeDirectory.

### EmployeeDirectory.jsx

This component manages:
- Routing
- Navbar
- EmployeeProvider
- ErrorBoundary
- Page layout

### EmployeeProvider

This component manages shared employee data and makes it available to child components.

### Routes

React Router checks the current URL and displays the matching page.

---

# 7. React Router

React Router allows navigation between pages without a full browser reload.

### Important Concepts

BrowserRouter:
Enables client-side routing.

Routes:
Contains route definitions.

Route:
Connects a URL to a component.

Link:
Allows navigation without reloading the application.

NavLink:
Works like Link but also provides information about whether a route is active.

useNavigate:
Allows navigation through JavaScript.

useParams:
Reads dynamic values from the URL.

Example:

URL:

```text
/employees/5/edit
```

Code:

```javascript
const { id } = useParams();
```

Result:

```javascript
id = "5";
```

The ID is returned as a string.

---

# 8. Navbar.jsx

Navbar provides navigation links for:
- Home
- Employees
- Add Employee

We use Link for the application title and NavLink for navigation options.

NavLink provides an isActive value.

This allows us to highlight the currently selected page.

The Navbar is placed outside Routes so that it remains visible when users navigate between pages.

---

# 9. employeeService.js

This file handles communication with the DummyJSON API.

The API URL is stored in the .env file.

The service contains four main functions.

## GET

```javascript
getEmployees()
```

Fetches employee records from the API.

## POST

```javascript
createEmployee(employee)
```

Sends new employee information to the API.

## PUT

```javascript
updateEmployee(id, employee)
```

Sends updated employee information.

## DELETE

```javascript
deleteEmployee(id)
```

Sends a request to delete an employee.

### Why formatEmployee()?

The API returns fields such as:

```javascript
{
  firstName: "Rahul",
  lastName: "Sharma",
  company: {
    department: "IT"
  }
}
```

Our application expects:

```javascript
{
  name: "Rahul Sharma",
  department: "IT"
}
```

formatEmployee() converts API data into the structure required by our application.

### Why handleResponse()?

It checks whether the API request succeeded.

If the response is unsuccessful, it throws an error.

Otherwise, it parses and returns the JSON response.

---

# 10. useFetch.js

useFetch is a custom React hook.

Its purpose is to manage API fetching logic.

It maintains four state variables:

```javascript
data
loading
error
retryCount
```

### data

Stores the API response.

### loading

Indicates whether an API request is running.

### error

Stores API error messages.

### retryCount

Triggers another API request when the user clicks Retry.

## How useFetch Works

We call:

```javascript
useFetch(getEmployees);
```

The getEmployees function is passed as an argument.

Inside useFetch:

```javascript
const result = await fetchFunction();
```

Since fetchFunction refers to getEmployees, this executes getEmployees().

The returned data is stored using:

```javascript
setData(result);
```

### Why useEffect?

useEffect runs the API fetching logic after rendering.

It also runs again when its dependencies change.

### Why useCallback?

useCallback preserves the refetch function reference between renders when its dependencies remain unchanged.

It does not automatically execute the function.

### Why retryCount?

When refetch() executes:

```javascript
setRetryCount(prev => prev + 1);
```

retryCount changes.

Since retryCount is a dependency of useEffect, the API fetching logic executes again.

### Why isActive?

It prevents an outdated API request from updating hook state after its effect has been cleaned up.

The cleanup does not cancel the network request itself.

### Returned Values

```javascript
return {
  data,
  loading,
  error,
  refetch
};
```

These values become available to whichever component or hook calls useFetch.

---

# 11. employeeReducer.js

A reducer manages state updates based on actions.

It receives:

```javascript
employeeReducer(state, action)
```

state:
Current application state.

action:
Describes the requested state change.

Our initial state is:

```javascript
const initialState = {
  employees: [],
  error: ""
};
```

## Reducer Actions

### SET_EMPLOYEES

Replaces the employee array.

```javascript
employees: action.payload
```

### ADD_EMPLOYEE

Adds a new employee at the beginning.

```javascript
employees: [
  action.payload,
  ...state.employees
]
```

### UPDATE_EMPLOYEE

Uses map() to replace the matching employee.

```javascript
employees: state.employees.map((employee) =>
  String(employee.id) === String(action.payload.id)
    ? action.payload
    : employee
)
```

### DELETE_EMPLOYEE

Uses filter() to remove the matching employee.

```javascript
employees: state.employees.filter(
  employee =>
    String(employee.id) !== String(action.payload)
)
```

### SET_ERROR

Stores an error message.

### CLEAR_ERROR

Clears the error message.

## map() vs filter()

map():
Creates a new array by transforming or replacing elements.

filter():
Creates a new array containing only elements that satisfy a condition.

---

# 12. Understanding useReducer and dispatch

Inside EmployeeContext:

```javascript
const [state, dispatch] = useReducer(
  employeeReducer,
  initialState
);
```

state contains the current data.

dispatch sends actions to the reducer.

Example:

```javascript
dispatch({
  type: "ADD_EMPLOYEE",
  payload: newEmployee
});
```

Execution:

1. dispatch receives the action.
2. React calls employeeReducer with the current state and action.
3. The reducer checks action.type.
4. The matching case calculates the new state.
5. React stores the new state.
6. Components using the updated state re-render.

Important:

The reducer should return new state objects rather than directly modifying existing state.

---

# 13. EmployeeContext.jsx

EmployeeContext manages shared employee information.

It connects:

- useFetch
- employeeService
- employeeReducer
- Local Storage
- React components

## Why Context?

Multiple pages need employee data.

For example:

HomePage needs employee statistics.

EmployeeListPage needs the employee array.

EmployeeDetailsPage needs one employee.

EditEmployeePage needs employee information and the edit function.

Instead of passing props through multiple intermediate components, we use Context.

## createContext

```javascript
const EmployeeContext = createContext(null);
```

Creates the Context object.

## EmployeeProvider

Wraps the application components that need employee data.

## useEmployees

A custom hook that reads EmployeeContext.

Example:

```javascript
const { employees } = useEmployees();
```

## Context Functions

### addEmployee()

Calls createEmployee() and dispatches ADD_EMPLOYEE.

### editEmployee()

Updates employee information and dispatches UPDATE_EMPLOYEE.

### removeEmployee()

Deletes an employee and dispatches DELETE_EMPLOYEE.

## useMemo

Used to memoize the Context value object.

This helps preserve the same object reference when its dependencies have not changed.

---

# 14. Complete API Data Flow

When the application loads:

```text
EmployeeProvider
       |
       v
useFetch(getEmployees)
       |
       v
getEmployees()
       |
       v
DummyJSON API
       |
       v
API Response
       |
       v
formatEmployee()
       |
       v
useFetch receives data
       |
       v
setData(result)
       |
       v
EmployeeContext useEffect
       |
       v
dispatch(SET_EMPLOYEES)
       |
       v
employeeReducer
       |
       v
state.employees updated
       |
       v
Context Provider
       |
       v
EmployeeListPage
       |
       v
EmployeeList
       |
       v
EmployeeCard
```

This is the main data flow of our application when loading employees from the API.

When saved Local Storage data already exists, the application initializes employee state from that saved data instead of replacing it with the API response.

---

# 15. EmployeeListPage.jsx

This is the main employee management page.

It gets employees using:

```javascript
const { employees, loading, error, refetch } = useEmployees();
```

It manages:

- Search
- Department filter
- City filter
- Sorting
- Card/Table view selection

## Search

We store the search value using useState.

```javascript
const [search, setSearch] = useState("");
```

We use includes() to check whether employee properties contain the search keyword.

## Department Filter

Checks whether the employee belongs to the selected department.

## City Filter

Checks whether the employee belongs to the selected city.

## Sorting

Uses localeCompare() to compare employee names alphabetically.

Ascending:

A to Z

Descending:

Z to A

## Clear Filters

Resets:
- Search
- Department
- City
- Sort order

## useMemo

Memoizes filtered and sorted employee results until the relevant dependencies change.

---

# 16. EmployeeCard.jsx

EmployeeCard displays information about one employee.

It receives:

```javascript
function EmployeeCard({ employee })
```

The employee object is passed as a prop.

It displays:
- Name
- Email
- Department
- City
- View Details
- Edit
- Delete

## Delete Functionality

When the Delete button is clicked:

1. A confirmation dialog appears.
2. The user confirms deletion.
3. handleDelete() calls removeEmployee().
4. Context performs the delete operation.
5. The reducer removes the employee.
6. React updates the displayed list.

## React.memo

EmployeeCard is exported using memo().

memo() can skip unnecessary renders when props remain unchanged.

However, Context changes can still cause the component to re-render.

---

# 17. EmployeeList.jsx

EmployeeList receives an employee array.

It uses map() to render an EmployeeCard for every employee.

```jsx
employees.map((employee) => (
  <EmployeeCard
    key={employee.id}
    employee={employee}
  />
))
```

The key helps React identify individual items in the list.

The employee prop passes one employee object to EmployeeCard.

---

# 18. Table.jsx and EmployeeTable.jsx

## Table.jsx

A reusable component that receives:

```javascript
columns
data
rowKey
```

columns:
Defines table headings and how values should be displayed.

data:
Contains the records.

rowKey:
Identifies each row.

The component uses nested map() operations.

The outer map creates rows.

The inner map creates cells.

## EmployeeTable.jsx

Defines employee-specific columns.

It passes those columns and the employee array to Table.jsx.

This separation allows Table.jsx to remain reusable.

---

# 19. Button.jsx

A reusable button component.

children:
Content displayed inside the button.

onClick:
Function executed when clicked.

type:
Button type.

variant:
Controls button styling.

disabled:
Disables interaction.

className:
Allows additional styling.

The parent component decides what action the button performs.

---

# 20. Input.jsx

A reusable input component.

Input is a controlled component because its value comes from React state.

When the user types, onChange calls the function provided by the parent.

Validation errors are displayed below the input.

Input itself does not perform employee validation.

---

# 21. employeeValidation.js

This file validates employee information.

It checks:

1. Name is required.
2. Name contains at least three characters.
3. Email is required.
4. Email has a valid basic format.
5. Department is selected.
6. City is required.

The function returns an errors object.

# 22. EmployeeForm.jsx

EmployeeForm is shared between Add and Edit pages.

It receives:

```javascript
initialData
onSubmit
submitLabel
```

## initialData

Contains existing employee information when editing.

When adding, initialData is undefined.

## onSubmit

A function provided by the parent page.

For adding:

```jsx
<EmployeeForm onSubmit={addEmployee} />
```

For editing:

```jsx
<EmployeeForm
  onSubmit={(data) => editEmployee(employee.id, data)}
/>
```

## submitLabel

Controls the submit button text.

## formData

Stores all input values in one object.

```javascript
const [formData, setFormData] = useState({
  name: "",
  email: "",
  department: "",
  city: ""
});
```

## handleChange()

Updates the correct property in formData.

```javascript
const { name, value } = e.target;
```

Then:

```javascript
setFormData(prev => ({
  ...prev,
  [name]: value
}));
```

The [name] syntax is a computed property name.

It allows one function to update different fields.

## handleSubmit()

Execution:

1. Prevent default form submission.
2. Validate formData.
3. Store validation errors.
4. Stop if validation fails.
5. Set submitting to true.
6. Call the onSubmit function.
7. Navigate to /employees after success.
8. Display an error if saving fails.
9. Set submitting to false.

---

# 23. Add Employee Flow

When the user clicks Add Employee:

```text
Navbar
   |
   v
/employees/new
   |
   v
AddEmployeePage
   |
   v
EmployeeForm
   |
   v
User enters information
   |
   v
handleChange()
   |
   v
formData updated
   |
   v
User submits
   |
   v
handleSubmit()
   |
   v
validateEmployee()
   |
   v
addEmployee()
   |
   v
createEmployee()
   |
   v
POST API
   |
   v
dispatch(ADD_EMPLOYEE)
   |
   v
Reducer updates employees
   |
   v
Local Storage saves changes
   |
   v
Navigate to Employee List
```

For newly added records, the final Context implementation assigns a unique local ID so they can be edited and deleted locally.

---

# 24. Edit Employee Flow

When the user clicks Edit:

1. React Router opens /employees/:id/edit.
2. useParams() retrieves the ID.
3. EditEmployeePage gets employees from Context.
4. find() locates the matching employee.
5. EmployeeForm receives initialData.
6. useEffect fills the form.
7. The user changes information.
8. handleChange updates formData.
9. The user submits.
10. Validation runs.
11. editEmployee() executes.
12. Context performs the update.
13. The reducer receives UPDATE_EMPLOYEE.
14. The employee array is updated.
15. Local Storage saves the change.
16. The user returns to the Employee List.

For locally created employees, editing happens in local state.

For existing API employees, the service sends a PUT request.

---

# 25. Delete Employee Flow

When the user clicks Delete:

1. EmployeeCard executes handleDelete().
2. window.confirm() asks for confirmation.
3. If Cancel is selected, deletion stops.
4. If OK is selected, removeEmployee() executes.
5. Context performs the delete operation.
6. dispatch sends DELETE_EMPLOYEE.
7. The reducer uses filter().
8. The matching employee is removed.
9. React updates the UI.
10. Local Storage saves the updated array.

For locally created employees, deletion happens locally.

For existing API employees, the service sends a DELETE request.

---

# 26. EmployeeDetailsPage.jsx

This page displays one employee's information.

It uses:

```javascript
const { id } = useParams();
```

Then:

```javascript
const employee = employees.find(
  emp => String(emp.id) === String(id)
);
```

find() returns the matching employee.

The page displays:
- Name
- Email
- Department
- City

It also provides:
- Edit Employee
- Back to Employees

If the employee does not exist, it displays Employee Not Found.

---

# 27. HomePage.jsx

HomePage displays application statistics.

It gets employees from Context.

It calculates:

## Total Employees

```javascript
employees.length
```

## Unique Departments

```javascript
new Set(employees.map(e => e.department)).size
```

## Unique Cities

```javascript
new Set(employees.map(e => e.city)).size
```

It also provides a View Employees link.

---

# 28. Local Storage

Local Storage allows employee information to remain available after refreshing the browser.

Our storage.js file contains:

```javascript
getStoredEmployees()
saveEmployees()
hasStoredEmployees()
clearStoredEmployees()
```

## Saving Data

```javascript
localStorage.setItem(
  STORAGE_KEY,
  JSON.stringify(employees)
);
```

JSON.stringify converts the employee array into a string.

## Reading Data

```javascript
JSON.parse(storedData)
```

JSON.parse converts the saved string back into JavaScript data.

## Integration with Context

When the application initializes:

1. Check whether saved employee data exists.
2. If it exists, load it into reducer state.
3. Otherwise, initialize from the API.
4. After initialization, save employee state changes.

Important:

Checking whether the storage key exists is different from checking whether the array contains employees.

An empty saved array can represent a valid state where all employees were deleted.

---

# 29. DummyJSON API Limitation

DummyJSON is a mock API.

POST, PUT, and DELETE operations are simulated.

Changes are not permanently saved on the API server.

This can cause problems when editing or deleting newly added employees.

Our final Context implementation handles newly created employees using unique local IDs.

For example:

```javascript
local-unique-id
```

When an employee has a local ID:
- Edit updates React state locally.
- Delete removes the employee locally.

For existing API employees:
- PUT and DELETE requests are still sent to DummyJSON.

Local Storage preserves the resulting employee array across browser refreshes.

This is suitable for learning and frontend demonstrations.

A production application would normally use a persistent backend and database.

---

# 30. ErrorBoundary.jsx

ErrorBoundary handles unexpected errors thrown while rendering descendant React components.

It uses a class component.

Important methods:

## getDerivedStateFromError()

Updates hasError when a rendering error occurs.

## componentDidCatch()

Logs information about the error.

## render()

Displays either:
- The normal child components
- An error fallback screen

## handleRetry()

Resets the error state.

Important:

ErrorBoundary does not automatically catch every error.

For example:
- Event handler errors
- Asynchronous API failures

These still require appropriate error handling.

---

# 31. NotFoundPage.jsx

This page handles unmatched URLs.

Our route is:

```jsx
<Route path="*" element={<NotFoundPage />} />
```

The asterisk matches URLs that do not match the other routes.

The page displays:
- 404
- Page Not Found
- Go Home

---

# 32. Important React Concepts Learned

## Components

Reusable pieces of the user interface.

## Props

Data passed from parent components to child components.

## useState

Stores local component state.

## useEffect

Runs side effects after rendering.

## useContext

Reads shared Context values.

## useReducer

Manages state updates through reducer actions.

## useCallback

Preserves function references between renders when dependencies remain unchanged.

## useMemo

Memoizes calculated values.

## Custom Hooks

Reusable functions that use React hooks.

Examples:

```javascript
useFetch()
useEmployees()
```

## Controlled Components

Form elements whose values are managed by React state.

## Conditional Rendering

Displays different UI based on conditions.

## map()

Transforms array elements and is commonly used to render lists.

## filter()

Creates an array containing matching elements.

## find()

Returns the first matching element.

## Set

Stores unique values.

## async/await

Handles asynchronous operations such as API requests.

## try/catch/finally

Handles successful and failed operations and cleanup.

## Spread Operator

Copies properties or array elements.

Example:

```javascript
{
  ...prev,
  name: "Rahul"
}
```

---

# 33. Final Testing Checklist

Before considering the application complete, verify:

- [ ] Application starts successfully
- [ ] Navbar navigation works
- [ ] Home page displays statistics
- [ ] Employee List displays API data
- [ ] Card View works
- [ ] Table View works
- [ ] Search works
- [ ] Department filter works
- [ ] City filter works
- [ ] Sorting works
- [ ] Clear Filters works
- [ ] Add Employee form opens
- [ ] Form validation works
- [ ] Adding an employee works
- [ ] Editing an existing employee works
- [ ] Editing a newly added employee works
- [ ] Employee Details page works
- [ ] Delete confirmation appears
- [ ] Deleting employees works
- [ ] Local Storage preserves changes
- [ ] Refreshing does not overwrite saved data
- [ ] Invalid URLs display the 404 page
- [ ] API errors display appropriate messages
- [ ] Error Boundary displays its fallback for rendering errors
- [ ] Application layout works on different screen sizes

---