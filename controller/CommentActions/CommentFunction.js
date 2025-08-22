import { Comments } from "../../model/CommentSchema.js";

export const LikeFunction = async (req, res) => {
    const { userId, likeUser } = req.body;

    try {

        const comment = await Comments.findById(userId);


        if (!comment) {
            return res.json({ success: false, message: "No such comment" });
        }

        if (comment.likeBy.includes(likeUser)) {
            comment.like--;
            comment.likeBy = comment.likeBy.filter(ele => ele !== likeUser);
            await comment.save();
            return res.json({ success: false, liked: false, message: "comment was already liked" });
        }


        if (comment.dislikeBy.includes(likeUser)) {
            comment.dislike--;
            comment.dislikeBy = comment.dislikeBy.filter(ele => ele !== likeUser);
        }

        comment.like++;
        comment.likeBy.push(likeUser);

        await comment.save();

        return res.json({ success: true, message: "liked comment successfully" })
    } catch (error) {
        return res.json({ success: false, message: "Faild Like login Backend " + error.message })
    }
}


export const DislikeFunction = async (req, res) => {
    const { userId, dislikeUser } = req.body;

    try {

        const comment = await Comments.findById(userId);


        if (!comment) {
            return res.json({ success: false, message: "No such comment" });
        }

        if (comment.dislikeBy.includes(dislikeUser)) {
            comment.dislike--;
            comment.dislikeBy = comment.dislikeBy.filter(ele => ele !== dislikeUser);
            await comment.save();
            return res.json({ success: false, disliked: false, message: "comment was already disliked" });
        }

        if (comment.likeBy.includes(dislikeUser)) {
            comment.like--;
            comment.likeBy = comment.likeBy.filter(ele => ele !== dislikeUser);;
        }

        comment.dislike++;
        comment.dislikeBy.push(dislikeUser);

        await comment.save();

        return res.json({ success: true, message: "disliked comment successfully" })
    } catch (error) {
        return res.json({ success: false, message: "Faild Dislike login Backend " + error.message })
    }
}


export const CanLikeDislike = async (req, res) => {
    const uid = req.query.uid;

    try {

        const comment = await Comments.find({
            $or: [
                {likeBy: uid},
                { dislikeBy: uid }
            ]
        })


        if (!comment) {
            return res.json({ success: false, message: "No such comment" });
        }

        const result = comment.map(cmnt => (
            {
                commentId: cmnt._id,
                liked: cmnt.likeBy.includes(uid),
                disliked: cmnt.dislikeBy.includes(uid),
            }
        ));

        return res.json({ success: true, result: result, message: "canLikeDislike data send" })

    } catch (error) {
        return res.json({ success: false, message: "faild like/dislike data : " + error.message })
    }

}