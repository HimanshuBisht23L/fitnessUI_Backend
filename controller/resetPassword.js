import models from '../model/Data_Schema.js'
import bcrypt from 'bcryptjs';

export const resetPassword = async (req, res) => {
    // const { email, otp, newpassword } = req.body;
    // console.log(req.body);
    const { email, newPassword } = req.body;

    // if(!email || !otp || !newpassword) {
    if(!email ||  !newPassword) {
        return res.json({success : false, message : "email, otp, newpassword are required !"})
    }

    try {
        
        const user = await models.LoggedUser.findOne({email : email});

        if(!user) { 
            return res.json({success : false, message : "Not an user" })    
        }


        // if(user.resetOTP == '' || user.resetOTP !== otp) {
        //     return res.json({success : false, message : "Please enter valid OTP" });    
        // }

        // if(user.resetOTPExpiredAt < Date.now()) {
        //     return res.json({success : false, message : "Your OTP has expired" });    
        // }


        const newhashpass = await bcrypt.hash(newPassword, 10);

        user.password = newhashpass;
        user.resetOTP = '';
        user.resetOTPExpiredAt = 0;

        user.save();

        return res.json({success : true, message : "Password reset successfully" })

    } catch (error) {
        return res.json({success : false, message : error.message })
    }

}