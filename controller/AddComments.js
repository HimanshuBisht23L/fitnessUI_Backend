import { Comments } from '../model/CommentSchema.js'

export const AddComments = async (req, res) => {
    const {user_id, name, email, comment} = req.body;

    try {

        if (!name || !email || !comment) {
            return res.json({success : false, message :  "missing details"})
        }

        try {

            const userComment = new Comments({
                user_id : user_id,
                email : email,
                name : name,
                comment : comment
            });
            await userComment.save();
            
        } catch (error) {            
            return res.json({success : false, message : error.message});
        }

        return res.json({success : true, message :  "comment added successfully"})
    } catch (error) {
        return res.json({success : false, message :  "comment adding faild : " + error.message})
    }
}