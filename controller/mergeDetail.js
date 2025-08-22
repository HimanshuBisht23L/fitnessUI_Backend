import models from '../model/Data_Schema.js'

export const mergeDetail = async (req, res) => {
    const { guestuserdata, useremail } = req.body;
    console.log(guestuserdata)
    console.log(useremail)

    if (!guestuserdata || !useremail) {
        return res.json({ success: false, message: "Merge unsuccessfull !" });
    }

    try {

        let user = await models.LoggedUserData.findOne({ email: useremail });

        if (!user) {
            // Create new user with empty task data
            user = new models.LoggedUserData({
                email: useremail,
                logs: [],
            });
        }

        for (const entry of guestuserdata) {

            user.logs.push({
                missions: entry.missions,
                level: entry.level,
                completedAt: entry.completedAt,
            });
        }
        await user.save();

        return res.json({ success: true, message: "Merge Successfull 🎉" });
    } catch (error) {
        return res.json({ success: true, message: error.message });
    }
}
