import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc.js';
import timezone from 'dayjs/plugin/timezone.js';
import models  from '../model/Data_Schema.js';

dayjs.extend(utc);
dayjs.extend(timezone);

const TIMEZONE = "Asia/Kolkata";

export const GuestMissions = async (req, res) => {
    console.log(req.body)
    try {
        const { user_uid, level, missions } = req.body;
        const formattedDate = dayjs().tz(TIMEZONE).format("DD MMM YYYY, hh:mm A");


        const newGuest = new models.GuestUser({
            user_uid,
            missions: {
                pushups: missions.pushups || "",
                pullups: missions.pullups || "",
                crunches: missions.crunches || "",
                situps: missions.situps || "",
                running: missions.running || "",
            },
            level: level || 0,
            completedAt: formattedDate,
        });

        await newGuest.save();

        res.status(201).send("Saved successfully");
    } catch (error) {
        console.error("Error saving guest user:", error);
        res.status(500).send("Server error");
    }
}