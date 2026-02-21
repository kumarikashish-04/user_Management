const User = require("../models/User");

const getUserByEmail = async (req, res) => {
    try {
        console.log("Query params: ",req.query);
        
        const { email } = req.params; // route param se
        const user = await User.findOne({ email }); // ❌ filter by email

        if (!user) return res.status(404).json({ message: "User nahi mila" });

        res.status(200).json(user);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = getUserByEmail;