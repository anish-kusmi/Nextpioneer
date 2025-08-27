const { User }= require('../Models/userModel')
const jwt = require('jsonwebtoken')


// Register API 
const register= async(req,res)=>{
    try{
    const {username, email, password}= req.body;
    if(!username || !email || !password)
    {
        return res.status(400).json({error: "All fields are required"});
    }
    // check if user already exist by email 
    const existingUser = await User.findOne({email})
    if(existingUser){
        return res.status(400).json({error:'User already exist'});
    }
    const user = new User({
        username,
        email,
        password
    });
    await user.save();
    
    res.status(201).json({message: " User registered successfully ", user})
    } catch(error){
        console.error("Error registering user:", error);
        res.status(500).json({error:"Server error. Please try again"});
    }
}


//Login API 

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // check if both fields are provided
        if (!email || !password) {
            return res.status(400).json({ error: "Email and password are required" });
        }

        // find user by email
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ error: "Invalid email or password" });
        }

        // check if password matches
        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(400).json({ error: "Invalid email or password" });
        }

        // generate token
        const token = jwt.sign(
            { id: user._id,
             email: user.email },
            process.env.JWT_SECRET || "iphone",
            { expiresIn: "1h" }
        );

        res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });
    } catch (error) {
        console.error("Error logging in user:", error);
        res.status(500).json({ error: "Server error. Please try again" });
    }


};


module.exports={ register, login }