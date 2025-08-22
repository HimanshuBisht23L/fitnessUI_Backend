import models from '../model/Data_Schema.js'

export const GetSystemDetail = async (req, res) => {

    const { email } = req.body;

    try {

        const systemDetail = await models.LoggedUserData.findOne({ email });
        const LatestLog = systemDetail.logs.sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt))[0];
        console.log(LatestLog.completedAt);

        const LatestLevel = LatestLog?.level ?? 0;
        console.log("Latest Level : " + LatestLevel);

        return res.json({ success: true, level : LatestLevel, lastdate : LatestLog.completedAt || null,  message: "Send System Data Successfull !" });
    } catch (error) {
        return res.json({ success: false, message: "Send System Data Not Successfull !" })
    }
}