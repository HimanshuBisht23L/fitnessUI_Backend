import models from '../model/Data_Schema.js'

export const getUserDetail = async (req, res) => {
    try {

        const { userId } = req.body;

        const user = await models.LoggedUser.findById(userId);

        if (!userId) {
            return res.json({ success: false, message: "User not found !" })
        }


        res.json({success : true, userdata : {
            name : user.name,
            email : user.email,
            id : user.id,
            isVerified : user.isAccountVerified,
        }})


    } catch (error) {
        return res.json({ success: false, message: error.message })
    }
}