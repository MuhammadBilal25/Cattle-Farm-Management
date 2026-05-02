const validateRegisterInput = (data) => {
    let errors = {};

    // Email validation
    if (!data.email) {
        errors.email = 'Email field is required';
    } else if (!data.email.endsWith('@gmail.com')) {
        errors.email = 'Email must be a valid @gmail.com address';
    }

    // Password validation
    if (!data.password) {
        errors.password = 'Password field is required';
    } else {
        const password = data.password;
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;

        if (!passwordRegex.test(password)) {
            errors.password = 'Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character';
        }
    }

    return {
        errors,
        isValid: Object.keys(errors).length === 0
    };
};

module.exports = {
    validateRegisterInput
};
