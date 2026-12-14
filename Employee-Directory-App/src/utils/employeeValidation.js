export function validateEmployee(formData){
    const errors = {};
    
    if(!formData.name.trim()){
        errors.name = "Name is required";
    }else if (formData.name.trim().length < 3){
        errors.name = "Name must contain at least 3 characters";
    }

    if(!formData.email.trim()) {
        errors.email = "Email is required";
    } else if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ){
        errors.email = "Please enter a valid email";
    }

    if(!formData.department){
        errors.department = "Please select a department"
    }

    if(!formData.city.trim()){
        errors.city = "City is required";
    }
    return errors; 
}
