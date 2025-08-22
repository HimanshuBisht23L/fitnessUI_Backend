import { Comments } from "../model/CommentSchema.js";

export const DeleteComment = async (req, res) => {
    const { id } = req.body;

    try {
        
        const findComment = await Comments.findById(id);

        if(findComment) {
            await findComment.deleteOne();
            return res.json({success : true, messsage : "Comment Deleted Successfully"})
        }
        else {
            return res.json({success : false, messsage : "No Such Comment"})
        }

    } catch (error) {
        return res.json({success : false, messsage : "Delete Faild : " + error.messsage})
    }
}