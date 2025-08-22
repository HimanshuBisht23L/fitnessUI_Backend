import { Comments } from "../model/CommentSchema.js";

export const FetchComments = async (req, res ) => {
    try {
        
        const comments = await Comments.find().sort({date : -1});

        if (comments) {
            return res.json({success : true, comments : comments, message : "Comment fetched successfully"})
        }
        else{
            return res.json({success : true, comments : {}, message : "No Comments Yet"})
        }

    } catch (error) {
        return res.json({success : false, message : error.message})
    }
}