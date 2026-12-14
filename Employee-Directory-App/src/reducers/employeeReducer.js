const initialState = {
  employees: [],
  error: ""
};

function employeeReducer(state, action) {
  switch (action.type) {
    case "SET_EMPLOYEES":
      return {
        ...state,
        employees: action.payload,
        error: ""
      };
    case "ADD_EMPLOYEE":
      return {
        ...state,
        employees: [
          action.payload,
          ...state.employees
        ]
      };
    case "UPDATE_EMPLOYEE":
      return {
        ...state,
        employees: state.employees.map((employee) =>
          String(employee.id) === String(action.payload.id)
            ? action.payload
            : employee
        )
      };
     case "DELETE_EMPLOYEE":
      return {
        ...state,
        employees: state.employees.filter(
          (employee) => String(employee.id) !== String(action.payload)
        )
      };
    case "SET_ERROR":
      return {
        ...state,
        error: action.payload
      };
    case "CLEAR_ERROR":
      return {
        ...state,
        error: ""
      };
    default:
      return state;
  }
}
export { initialState };
export default employeeReducer; 