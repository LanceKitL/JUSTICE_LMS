const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const User = require("../Models/User");

// registration
const register = async (req, res, next) => {
    const {username,email,password} = req.body;
    try {
        const hashPassword = await bcrypt.hash(password,10);
        const user = new User({
            username,
            email,
            password: hashPassword
        })
        await user.save();
        res.json({message: 'Registration Successful'});
    } catch (error) {
        next(error)
    }
}

const login = async (req,res,next) => {
    const { username, password } = req.body;
    try {
        const user = await User.findOne({username});
        if(!user){
            return res.status(404).json("Username or Password is incorrect!");
        }

        await user.comparePassword(password);

        const token = jwt.sign({userId: user._id}, process.env.SECRET_KEY, {
            expiresIn: '1 hour'
        });
        res.status(200).json({token, user: {username: user.username, role: user.role}});
    } catch (error) {
        next(error);        
    }
}

module.exports = {register, login};