const mongoose = require("mongoose");
const argon2 = require("argon2");

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    email: { type: String, required: true, unique: true }
});

// Verify password method
userSchema.methods.validatePassword = async function (password) {
    try {
        return await argon2.verify(this.password, password);
    } catch (err) {
        console.error("Error verifying password:", err);
        return false;
    }
};

const User = mongoose.model("User", userSchema);
module.exports = User;
