// const mockEmployees = [
//             {
//                 id: 1,
//                 name: "Rahul sharma",
//                 email: "rahul@example.com",
//                 department: "IT",
//                 city: "Delhi"
//             },
//             {
//                 id: 2,
//                 name: "Priya verma",
//                 email: "priya@example.com",
//                 department: "HR",
//                 city: "Mumbai"
//             },
//             {
//                 id: 3,
//                 name: "Amit kumar",
//                 email: "amit@example.com",
//                 department: "Finance",
//                 city: "Jaipur"
//             },
//             {
//                 id: 4,
//                 name: "Sneha singh",
//                 email: "sneha@example.com",
//                 department: "IT",
//                 city: "Bangalore"
//             },
//             {
//                 id: 5,
//                 name: "Rohan das",
//                 email: "rohan@example.com",
//                 department: "Marketing",
//                 city: "Kolkata"
//             }
// ];
// export function getEmployees(){
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(mockEmployees);
//         },1000);
//     });
// }

const API_URL = import.meta.env.VITE_API_URL;

// Convert API user into our employee format
function formatEmployee(user) {
  return {
    id: user.id,
    name: `${user.firstName} ${user.lastName}`,
    email: user.email,
    department: user.company?.department || "General",
    city: user.address?.city || "Unknown"
  };
}

// Common API response handler
async function handleResponse(response) {
  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }
  return response.json();
}

// GET: Fetch all employees
export async function getEmployees() {
  const response = await fetch(`${API_URL}?limit=0`);
  const data = await handleResponse(response);
  return data.users.slice(0,100).map(formatEmployee);
}

// POST: Add employee
export async function createEmployee(employee) {
  const nameParts = employee.name.trim().split(/\s+/);
  const response = await fetch(`${API_URL}/add`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      firstName: nameParts[0],
      lastName: nameParts.slice(1).join(" ") || nameParts[0],
      email: employee.email,
      company: {
        department: employee.department
      },
      address: {
        city: employee.city
      }
    })
  });
  const data = await handleResponse(response);
  return {
    ...employee,
    id: data.id
  };
}

// PUT: Update employee
export async function updateEmployee(id, employee) {
  const nameParts = employee.name.trim().split(/\s+/);
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      firstName: nameParts[0],
      lastName: nameParts.slice(1).join(" ") || nameParts[0],
      email: employee.email,
      company: {
        department: employee.department
      },
      address: {
        city: employee.city
      }
    })
  });
  await handleResponse(response);
  return {
    ...employee,
    id
  };
}
 
// DELETE: Delete employee
export async function deleteEmployee(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });
  
  return handleResponse(response);
}


