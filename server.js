import express from 'express'
import cors from 'cors'
import MonngoDB from './mongoConnection.js';
import models from './model/Data_Schema.js'; // models.LoggedUser / models.GuestUser
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc.js';
import timezone from 'dayjs/plugin/timezone.js';
import { ValiDateSignupDetail } from './Validation/ValiDateSignupDetail.js'
import { ValiDateLoginDetail } from './Validation/ValiDateLoginDetail.js'
import dotenv from 'dotenv'
import { signupUser } from './controller/signupUser.js';
import { loginUser } from './controller/loginUser.js';
import { logoutUser } from './controller/logoutUser.js';
import { userAuth } from './middleware/userAuth.js';
import { SendVerifyOtp } from './controller/sendVerifyOTP.js'
import { VerifyEmail } from './controller/verifyEmail.js'
import cookieParser from 'cookie-parser';
import { isAuthenticated } from './controller/isAuthenticated.js';
import { sendPasswordResetOtp } from './controller/sendPasswordResetOtp.js'
import { resetPassword } from './controller/resetPassword.js';
import { getUserDetail } from './controller/getUserDetail.js';
import { mergeDetail } from './controller/mergeDetail.js';
import { fetchAllGuestData } from './controller/fetchAllGuestData.js';
import { verifyPassResetOtp } from './controller/verifyPassResetOtp.js';
import { GuestMissions } from './controller/GuestMissions.js';
import { LoggedUserMissions } from './controller/LoggedUserMissions.js';
import { GetSystemDetail } from './controller/GetSystemDetail.js';
import { DeleteGuestUserData } from './controller/DeleteGuestUserData.js';
import { AddComments } from './controller/AddComments.js';
import { FetchComments } from './controller/FetchComments.js';
import { DeleteComment } from './controller/DeleteComment.js';
import { LikeFunction, DislikeFunction, CanLikeDislike } from './controller/CommentActions/CommentFunction.js';
import { ContactData } from './controller/ContactData/ContactData.js'
import { GetCompletedDays } from './controller/GetCompletedDays.js';




dayjs.extend(utc);
dayjs.extend(timezone);

const originURL = ["https://fitnessuiapp.pages.dev","http://localhost:5173"]

const app = express();
app.use(cors({
    origin: originURL,
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));
app.use(express.json());
app.use(cookieParser());

dotenv.config();




MonngoDB().then(() =>
    console.log("Connection Successfully!")
).catch(() =>
    console.log("Connection UnSuccessfull!")
)


app.get("/", (req, res) => {
    res.send("HELLO WORLD!")
})

// Save Guest Task Data to DB 
app.post("/missions", GuestMissions);

// Save Logged User Task Data to DB 
app.post("/user/missions", LoggedUserMissions);

// Get Last Task Data to LocalStorage for Guest User
app.get("/missions/:uid", async (req, res) => {
    try {
        console.log(req.params.user_uid)
        const latestEntry = await models.GuestUser
            .findOne({ user_uid: req.params.user_uid })
            .sort({ date: -1 })
            .exec();

        if (!latestEntry) {
            return res.status(404).json({ message: "No records found" });
        }

        res.json(latestEntry);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }

});


// Sign Up User
app.post("/auth/signup", ValiDateSignupDetail, signupUser)
// Login User
app.post("/auth/login", ValiDateLoginDetail, loginUser)

// Log Out User
app.post("/auth/logout", logoutUser)

// send Email verify OTP route
app.post("/auth/send_verify_otp", userAuth, SendVerifyOtp)
// verify email route
app.post("/auth/verify_account", userAuth, VerifyEmail)

// check authenticated route
app.post("/auth/isAuthenticated", userAuth, isAuthenticated)
// send reset password OTP route
app.post("/auth/send_reset_password_otp", sendPasswordResetOtp)
// reset password otp check route
app.post("/auth/reset_password_otp_verify", verifyPassResetOtp)
// reset password route
app.post("/auth/reset_password", resetPassword)

// Get User Detail route
app.get("/auth/api/user_detail", userAuth, getUserDetail)
// merge GuestUser and LoggedUser Detail route
app.get("/user/guest_data/:uid", fetchAllGuestData)
// merge GuestUser and LoggedUser Detail route
app.post("/user/merge_data", mergeDetail)

// Get LoggedUser Level Detail route
app.post("/user/system_detail", GetSystemDetail);

// Deleting Guest User Data route
app.post("/delete/guest_data", DeleteGuestUserData);

// Add Comments route
app.post("/user/comments", AddComments);

// Fetch Comments route
app.get("/user/fetchComments", FetchComments);

// Delete Comments route
app.post("/user/DeleteComment", DeleteComment);
// Like button route
app.post("/user/like", LikeFunction);
// Dislike button route
app.post("/user/dislike", DislikeFunction);
// check like/dislike data route
app.get("/user/comment_data", CanLikeDislike);


// Contact Us route
app.post("/user/contact_message", ContactData);

// Days Completed route
app.post("/user/Taskdays", GetCompletedDays);



const port = process.env.PORT;
app.listen(port, () => {
    console.log(`Server running at http://127.0.0.1:${port}/`);
}); 
