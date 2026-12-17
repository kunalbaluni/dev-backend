const express = require("express");
const connectDB = require("./config/database");
const app = express();
const port = 6000;
const UserModel = require("./models/user");
const bcrypt = require("bcrypt");
const validator = require("validator");
const cookieParser = require("cookie-parser")
const jwt = require("jsonwebtoken")
const { validateSignupData } = require(`./utils/validation`);
const { userAuth } = require(`./middlewares/authCheck`)

app.use(express.json());
app.use(cookieParser());

app.post(`/signup`, async (req, res) => {
    try {
        validateSignupData(req)
        const { firstName, lastName, email, password, age } = req.body;
        const passwordHash = await bcrypt.hash(password, 10)
        const user = new UserModel({
            firstName, lastName, email, password: passwordHash, age
        });
        await user.save();
        res.send(`User created successfully`);
    }
    catch (err) {
        res.status(500).send(`Error creating user: ${err}`);
    }
});

app.post(`/login`, async (req, res) => {
    try {
        const { email, password } = req.body;

        if (typeof email !== "string" || !validator.isEmail(email)) {
            return res.status(400).send(`Email not valid`);
        }
        if (typeof password !== "string" || password.length === 0) {
            return res.status(400).send(`Password is required`);
        }

        const user = await UserModel.findOne({ email });
        if (!user) {
            return res.status(401).send(`Invalid email or password`);
        }

        const isPasswordValid = await user.validatePassword(password);
        if (!isPasswordValid) {
            return res.status(401).send(`Invalid email or password`);
        }

        const jwtToken = await user.getJwt()

        res.cookie("token", jwtToken, {
            expires: new Date(Date.now() + 8 * 3600000), // cookie will be removed after 8 hours
        })
        return res.send(`User logged in successfully`);
    } catch (err) {
        res.status(500).send(`Unable to log in`);
    }
})

app.get(`/users`, async (req, res) => {
    const userEmail = req.body.email;
    try {
        const user = await UserModel.find({
            email: userEmail
        });
        if (user.length === 0) {
            res.status(404).send(`User with email ${userEmail} not found`);
        }
        else {
            res.send(user);
        }
    }
    catch (err) {
        res.status(500).send(`Error fetching user: ${err}`);
    }
});

app.get(`/profile`, userAuth, async (req, res) => {
    try {
        res.send(`auth chekc done ` + req.user)
    }
    catch (err) {
        res.status(404).send("ERROR : " + err.message)
    }

});

app.post(`/sendConnectionRequest`, userAuth, async (req, res) => {
    const { firstName, lastName, age, email } = req.user;
    res.send(`${firstName} ${lastName} send the connection request to you. His email is ${email} and age is ${age}`)
})



connectDB()
    .then(() => {
        app.listen(port, () => {
            console.log(`mondoDb connected and port is ${port}`);
        });
    })
    .catch((err) => {
        console.error(`Unable to start server: ${err.message}`);
    });

