import models from '../model/Data_Schema.js'

export const VerifyEmail = async (req, res) => {
    console.log(req.body);
    const { userId, otp } = req.body;

    if (!userId || !otp) {
        return res.json({ success: false, message: "Missing Detail !" });
    }

    try {

        const user = await models.LoggedUser.findById(userId);

        if (!user) {
            return res.json({ success: false, message: "user not found" });
        }

        if (user.verifyOTP === "" || user.verifyOTP !== otp) {
            return res.json({ success: false, message: "Invalid otp" });
        }

        if (user.OTPExpiredAt < Date.now()) {
            return res.json({ success: false, message: "otp expired" });
        }


        user.isAccountVerified = true;
        user.verifyOTP = ''
        user.OTPExpiredAt = 0
        await user.save();


        return res.json({ success: true, message: "email verified succesfully" });

    } catch (error) {
        return res.json({ success: false, message: error.message });
    }

}