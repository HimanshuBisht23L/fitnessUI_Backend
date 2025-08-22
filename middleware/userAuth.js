import jwt from 'jsonwebtoken'

export const userAuth = (req, res, next) => {
    const { token } = req.cookies;

    if (!token) {
        return res.json({ success: false, message: "not authorized login again" });
    }

    try {

        const decoded_token = jwt.verify(token, process.env.SECRET_KEY);

        
        if (decoded_token.id) {
            req.body = req.body || {}

            req.body.userId = decoded_token.id;
            // req.userId = decoded_token.id
            // console.log(req.userId)
            next();
        }
        else {
            return res.json({ success: false, message: "not authorized login again" });
        }


    } catch (error) {
        return res.json({ success: false, message: "Test" + error.message });
    }

}