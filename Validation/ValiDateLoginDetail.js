

export const ValiDateLoginDetail = async (req, res, next) => {
    const { Email, Password } = req.body;
    console.log(req.body)

    if (!Email || !Password) {
        return res.json({ success : false, message: "All fields are required" });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if( !Email || !emailRegex.test(Email) ) {
        return res.json({ success : false, message: "Please enter valid email address." });
    }

    if( !Password || Password.length < 8 ) {
        return res.json({ success : false, message: "Password Length should more than 8" });
    }

    next();
}


