const STORAGE_KEY = "employee_directory_data";

// Get employees from Local Storage
export function getStoredEmployees() {
  try {
    const storedData = localStorage.getItem(STORAGE_KEY);
    return storedData ? JSON.parse(storedData) : [];
  } catch (error) {
    console.error("Unable to read Local Storage:", error);
    return [];
  } 
}
 
// Save employees to Local Storage
export function saveEmployees(employees) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(employees)
    );
  } catch (error) {
    console.error("Unable to save employees:", error);
  }
}
 
// Check whether employee data already exists
export function hasStoredEmployees() {
  return localStorage.getItem(STORAGE_KEY) !== null;
}
 
// Clear Local Storage
export function clearStoredEmployees() {
  localStorage.removeItem(STORAGE_KEY);
}