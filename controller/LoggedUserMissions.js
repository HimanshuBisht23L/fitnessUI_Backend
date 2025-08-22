import models from '../model/Data_Schema.js'

export const LoggedUserMissions = async (req, res) => {
    console.log(req.body);
    const { user_data, email } = req.body;

    try {

        let user = await models.LoggedUserData.findOne({ email : email });

        if (!user) {
            // Create new user with empty task data
            user = new models.LoggedUserData({
                email: email,
                logs: [],
            });
        }

        user.logs.push({
            missions: user_data.missions,
            level: user_data.level,
            completedAt: user_data.completedAt,
        });

        await user.save();


        return res.json({ success: true, message: "Data Successfully Added To DB" });
    } catch (error) {
        return res.json({ success: false, message: error.message + "ERROR OCCURED1" });
    }
}