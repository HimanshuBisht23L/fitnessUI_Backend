import models from '../model/Data_Schema.js'

export const GetCompletedDays = async (req, res) => {
    const {id, guest} = req.body;

    if (!id) {
        return res.json({ success: false, message: "some error occured try re-login later" })
    }

    try {

        if (guest) {
            const userData = await models.GuestUser.find({ user_uid: id });
            let dates = [];
            for (const data of userData) {
                dates.push(data.completedAt);
            }
            return res.json({ success: true, datesArray: dates, message: "send successfull" })
        }
        else {
            const userData = await models.LoggedUserData.findOne({ email : id });
            if (!userData) {
                return res.json({ success: false, message: "No logged user found" });
            }
            let tasks = userData.logs || [];
            let dates = [];
            for (let i = 0; i < tasks.length; i++) {
                dates.push(tasks[i].completedAt);
            }
            return res.json({ success: true, datesArray: dates, message: "send successfull" })
        }

    } catch (error) {
        return res.json({ success: false, message: "send unsuccessfull" })
    }

}