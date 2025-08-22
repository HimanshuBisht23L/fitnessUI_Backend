import models from '../model/Data_Schema.js'

export const DeleteGuestUserData = async (req , res) => {
    const { user_uid } = req.body;
    console.log(user_uid)

    try {
        
        const deleted = await models.GuestUser.deleteMany({ user_uid }) || 0;

        if(deleted.deletedCount > 0) {
            return res.json({success : true, message : "Guest User Data Deleted Successfully ✔️ "});
        }
        else {
            return res.json({success : false, message : "Guest User Doesn't have Data."});
        }

    } catch (error) {
        return res.json({success : false, message : error.message});
    }
}