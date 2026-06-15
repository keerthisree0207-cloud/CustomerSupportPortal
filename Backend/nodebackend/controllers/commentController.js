const Comment = require("../models/Comment");

exports.addComment = async (req, res) => {

    try {

        const comment = await Comment.create(req.body);

        res.status(201).json(comment);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

exports.getComments = async (req, res) => {

    try {

        const comments = await Comment.find({
            ticketId: req.params.ticketId
        });

        res.json(comments);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

exports.updateComment = async (req, res) => {

    try {

        const comment =
        await Comment.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(comment);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

exports.deleteComment = async (req, res) => {

    try {

        await Comment.findByIdAndDelete(
            req.params.id
        );

        res.json({
            message:
            "Comment Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};