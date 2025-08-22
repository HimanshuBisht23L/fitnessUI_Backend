
// Check user is authenticated or not
export const isAuthenticated = async (req , res) => {

    try {
        return res.json({success : true, message : "user authenticated"});
    } catch (error) {
        return res.json({success : false, message : "NO" + error.message});
    }

}