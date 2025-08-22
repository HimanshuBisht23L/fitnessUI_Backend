import models from '../model/Data_Schema.js'

export const verifyPassResetOtp = async (req, res) => {
    const { email, otp } = req.body;

    if (!email || !otp) {
        return res.json({ success: false, message: "email, otp are required !" })
    }

    try {

        const user = await models.LoggedUser.findOne({ email });

        if (!user) {
            return res.json({ success: false, message: "Not an user" })
        }

        if (user.resetOTP == '' || user.resetOTP != otp) {
            return res.json({ success: false, message: "Please enter valid OTP" })
        }

        if (user.resetOTPExpiredAt < Date.now()) {
            return res.json({ success: false, message: "Your OTP has expired" });
        }


        return res.json({ success: true, message: "OTP is verified" })


    } catch (error) {
        return res.json({ success: false, message: error.message })
    }
}