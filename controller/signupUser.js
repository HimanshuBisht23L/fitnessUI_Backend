import models from '../model/Data_Schema.js'
import JWT from 'jsonwebtoken'
import bcrypt from 'bcryptjs';
import transporter from '../nodemailer.js';


export const signupUser = async (req, res) => {
    const { FullName, Email, Password } = req.body;

    try {
        const alreadyUser = await models.LoggedUser.findOne({ email: Email });
        if (alreadyUser) {
            return res.json({ success: false, message: "User already exists" });
        }

        const hashPass = await bcrypt.hash(Password, 10);


        const user = new models.LoggedUser({
            name: FullName,
            email: Email,
            password: hashPass
        });

        await user.save();

        const token = JWT.sign({ id: user._id }, process.env.SECRET_KEY, { expiresIn: '7d' }); // {id, Secret key, Expiry}

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENVIRONMENT === 'production',
            sameSite: process.env.NODE_ENVIRONMENT === 'production' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });


        // Sending Welcome Email
        const mailOptions = {
            from: process.env.SENDER_EMAIL,
            to: Email,
            subject: "Welcome to FitnessUI 💪",
            text: `Welcome to Fitness UI. Your Account has been created with email id: ${Email}`,
        }
        
        
        try {
            await  transporter.sendMail(mailOptions)
            // console.log(user.id);
            console.log("Message sent:", mailOptions.messageId);
        } catch (error) {
            console.log("Message Not Sent Some Problem Occured : ", error.message);
        }

        return res.status(201).json({ success: true, message: "Register successful", token });

    } catch (error) {
        return res.status(500).json({ success: false, message: "Register failed", error: error.message });
    }

}