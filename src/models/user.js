const mongoose = require(`mongoose`);
const { Schema } = mongoose;

const userSchema = new Schema({
    firstName: {
        type: String,
        trim: true,
        required: true
    },
    lastName: {
        type: String,
        trim: true,
        required: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        unique: true,
        immutable: true
    },
    password: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        min: 18,
        max: 60,
        validate: {
            validator: function (value) {
                if (value < 1) return false;
            },
            message: "Age must be a greater than"
        }
    },
    gender: {
        type: String,
        enum: ['Male', 'Female', 'Other'],
        default: "Other"
    }
},
    {
        timestamp: true
    });

userSchema.method.getJwt = async function () {
    const token = await jwt.sign({ _id: this._id }, "kunalbaluni", {
        expiresIn: "7days"
    });
    return token;
}

userSchema.method.validatePassword = async function (passwordByUser) {
    const isPasswordValid = await bcrypt.compare(passwordByUser, this.password);
    return isPasswordValid;
}

const UserModel = mongoose.model(`User`, userSchema);

module.exports = UserModel;