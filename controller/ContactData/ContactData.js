import { Contact } from "../../model/ContactSchema.js";
import transporter from "../../nodemailer.js";

export const ContactData = async (req, res) => {
    const { name, email, number, issue } = req.body;

    if (!name || !email || !number || !issue) {
        return res.json({ success: false, message: "detail insufficient" });
    }

    try {

        const newContact = new Contact({
            name: name,
            email: email,
            number: number,
            ContactMessage: issue
        })

        await newContact.save();


        // Send Email to Admin
        const mailToAdmin = {
            from: process.env.SENDER_EMAIL,
            to: process.env.SENDER_EMAIL,
            subject: `Message from ${name}, a fitnessUi user`,
            text: issue,
            replyTo: email
        }

        await transporter.sendMail(mailToAdmin);

        return res.json({ success: true, message: "issue or message send successfully to admin" });
    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
}