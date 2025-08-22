import models from '../model/Data_Schema.js'
import bcrypt from 'bcryptjs'
import JWT from 'jsonwebtoken'

export const loginUser = async (req, res) => {
    const { Email, Password } = req.body;

    if (!Email || !Password) {
        return res.status(400).json({ success: false, message: "Email and password are required" });
    }

    try {

        const user = await models.LoggedUser.findOne({ email: Email })
        if (!user) {
            return res.status(401).json({ success: false, message: "Invalid user!" });
        }

        const passMatch = await bcrypt.compare(Password, user.password);
        if (!passMatch) {
            return res.status(401).json({ success: false, message: "Invalid password!" });
        }


        // Token Will be Generated after validation

        const token = JWT.sign({ id: user._id }, process.env.SECRET_KEY, { expiresIn: '7d' }); // {id, Secret key, Expiry}

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENVIRONMENT === 'production',
            sameSite: process.env.NODE_ENVIRONMENT === 'production' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return res.status(200).json({ success: true, message: "Login successful", token });

    } catch (error) {
        return res.status(500).json({ success: false, message: "Server error: " + error.message });
    }
}