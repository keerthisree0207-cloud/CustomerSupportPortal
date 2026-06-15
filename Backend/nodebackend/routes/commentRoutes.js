const express = require("express");

const router = express.Router();

const {
    addComment,
    getComments,
    updateComment,
    deleteComment
} = require("../controllers/commentController");

router.post("/add", addComment);

router.get("/ticket/:ticketId", getComments);

router.put("/update/:id", updateComment);

router.delete("/delete/:id", deleteComment);

module.exports = router;