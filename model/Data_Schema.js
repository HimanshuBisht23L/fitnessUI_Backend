import mongoose from 'mongoose';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc.js';
import timezone from 'dayjs/plugin/timezone.js';

dayjs.extend(utc);
dayjs.extend(timezone);

const TIMEZONE = "Asia/Kolkata";

const guestSchema = new mongoose.Schema({
    user_uid: {
        type: String,
        required: true
    },
    missions: {
        pushups: String,
        pullups: String,
        running: String,
        crunches: String,
        situps: String,
    },
    level: {
        type: Number,
        default: 0
    },
    completedAt: {
        type: Date,
        default: () => dayjs().tz(TIMEZONE).toDate(),
    }
});


const logUserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    verifyOTP: { type: String, default: '' },
    OTPExpiredAt: { type: Number, default: 0 },
    isAccountVerified: { type: Boolean, default: false },
    resetOTP: { type: String, default: '' },
    resetOTPExpiredAt: { type: Number, default: 0 },
})




const missionLogSchema = new mongoose.Schema({
    missions: {
        pushups: String,
        pullups: String,
        running: String,
        crunches: String,
        situps: String,
    },
    level: {
        type: Number,
        default: 0,
    },
    completedAt: {
        type: Date,
        default: () => dayjs().tz(TIMEZONE).toDate(),
    },
});


const loggedUserDataSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
    },
    logs: [missionLogSchema],
});




const GuestUser = mongoose.model('guest_user_levels', guestSchema);
const LoggedUser = mongoose.model('users', logUserSchema);
const LoggedUserData = mongoose.model('userdata', loggedUserDataSchema);

export default { GuestUser, LoggedUser, LoggedUserData };
