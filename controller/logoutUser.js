export const logoutUser = async (req, res) => {

    try {
        res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENVIRONMENT === 'production',
            sameSite: process.env.NODE_ENVIRONMENT === 'production' ? 'none' : 'strict',
        })

           return res.json({ success: true, message: "logged out Successfully" })

    } catch (error) {
        return res.json({ success: false, message: error.message })
    }

}