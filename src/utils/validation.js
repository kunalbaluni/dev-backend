const validator = require("validator");
const validateSignupData = (req) => {
    const { firstName, lastName, email, password, age } = req.body;

    if (!firstName || !lastName) {
        throw new Error(`Name is not Valid`);
    } else if (!validator.isEmail(email)) {
        throw new Error(`Email is not valid`)
    } else if (!validator.isStrongPassword(password)) {
        throw new Error(`password is weak, try again`)
    }
    else if (!validator.isNumeric(age)) {
        throw new Error(`age should be number`)
    }
}
module.exports = {
    validateSignupData
}