const jwt = require("jsonwebtoken");
const UserModel = require("../models/user");

const userAuth = async (req, res, next) => {
    const cookies = req.cookies;
    try {
        const { token } = cookies;
        if (!token) { throw new Error(`token is not valid`) }
        const decodedObj = await jwt.verify(token, "kunalbaluni");

        const { _id } = decodedObj;
        const user = await UserModel.findById(_id);

        if (!user) {
            throw new Error(`User not found`)
        }
        req.user = user;
        next();
    } catch (err) {
        res.status(404).send("ERROR " + err.message);
    }

}

module.exports = {
    userAuth
};