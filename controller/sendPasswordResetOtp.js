import models from '../model/Data_Schema.js'
import transporter from '../nodemailer.js';

export const sendPasswordResetOtp = async (req, res) => {
    const { email } = req.body;

    if (!email) {
        return res.json({ success: false, message: "email is required!" })
    }

    try {

        const user = await models.LoggedUser.findOne({ email: email })

        if (!user) {
            return res.json({ success: false, message: "user doesn't exist" })
        }

        const otp = Math.floor(10000 + Math.random() * 90000);

        user.resetOTP = otp;
        user.resetOTPExpiredAt = Date.now() + 15 * 60 * 1000; // 15 Min

        await user.save();

        console.log(user.email);
        console.log(email);

        const sendOtoToUser = {
            from: process.env.SENDER_EMAIL,
            to: email,
            subject: "Reset verification otp for FitnessUI 💪",
            text: `Welcome to Fitness UI. Your reset verification OTP is : ${otp}`,
        }

        await transporter.sendMail(sendOtoToUser);

        return res.json({ success: true, message: "reset OTP send successfully" });

    } catch (error) {
        return res.json({ success: false, message: error.message })
    }
}