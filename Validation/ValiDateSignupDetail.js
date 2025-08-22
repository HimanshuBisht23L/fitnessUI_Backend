

export const ValiDateSignupDetail = async (req, res, next) => {
    const { FullName, Email, Password } = req.body;
    console.log(req.body)

    if (!FullName || !Email || !Password) {
        return res.json({ success : false, message: "All fields are required." });
    }
    
    if(FullName.length < 4 || FullName.length > 25 ) {
        return res.json({ success : false, message: "Name Length should more than 3" });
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


