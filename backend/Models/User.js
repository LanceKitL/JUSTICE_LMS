const mongoose = require('mongoose');
const bcrypt = require('bcrypt');


const userSchema = new mongoose.Schema({

    username: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password:{
        type: String,
        required: true
    },
    role:{
        type: String,
        enum: ['student', 'teacher', 'admin'],
        default: 'student' // Find a way to separate the student and teacher login
    }
},{tiemestamps: true});

// Hashing password before saving to database
userSchema.pre('save', async function(next){
    const user = this;
    if(!user.isModified('password')) return next();

    try {
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(user.password, salt);
        next();
    } catch (error) {
        return next(error);
    }
});

// Method to compare password during login
// You can use it by saying user.comparepassword(password) 
userSchema.methods.comparePassword = async function(pass){
    return bcrypt.compare(pass, this.password);
}

const User = mongoose.model('User', userSchema);

module.exports = User;
