import models from '../model/Data_Schema.js'

export const fetchAllGuestData = async (req,res) => {
    try {

        const uid = req.params.uid;
        console.log(uid);
        const userData = await models.GuestUser.find({user_uid : uid}).sort({ completedAt: 1 }) || 0;

        if(!userData) {
            return res.json({success : true, userdata : {}, message : "guest userdata is empty" });    
        }

        return res.json({success : true, userdata : userData, message : "fetching guest userdata successfull" });
    } catch (error) {
        return res.json({success : false, message : error.message });
    }
}