import models from "../model/Data_Schema.js";
import transporter from "../nodemailer.js";

export const SendVerifyOtp = async (req, res) => {
    try {

        const { userId } = req.body;

        // console.log(userId)
        const user = await models.LoggedUser.findById(userId);

        if (user.isAccountVerified) {
            return res.json({ success: true, message: "account Email already Verified" });
        }

        const otp = Math.floor(10000 + Math.random() * 90000);

        user.verifyOTP = otp;
        user.OTPExpiredAt = Date.now() + 24 * 60 * 60 * 1000; // 1 Day

        await user.save();

        const sendOtoToUser = {
            from: process.env.SENDER_EMAIL,
            to: user.email,
            subject: "Verification otp for FitnessUI 💪",
            text: `Welcome to Fitness UI. Your Verification OTP is : ${otp}`,
        }

        await transporter.sendMail(sendOtoToUser);

        return res.json({ success: true, message: "OTP send to user email" });

    } catch (error) {
        return res.json({ success: false, message: "Test 2 " + error.message });
    }
}