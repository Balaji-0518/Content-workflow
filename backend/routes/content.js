const express = require("express");
const Content = require("../models/Content");
const auth = require("../middleware/auth");

const router = express.Router();



router.get("/my", auth(["AUTHOR"]), async (req, res) => {
  try {
    const contents = await Content.find({
      authorId: req.user.id
    });

    res.json(contents);
  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
});


router.post("/", auth(["AUTHOR"]), async (req, res) => {
  try {
    const content = await Content.create({
      title: req.body.title,
      body: req.body.body,
      authorId: req.user.id
    });

    res.json(content);
  } catch (err) {
    console.log("ERROR:", err);

    res.status(500).json({
      error: err.message
    });
  }
});


router.get("/", auth(["EDITOR"]), async (req, res) => {
  try {
    const contents = await Content.find();

    res.json(contents);
  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
});

router.put("/:id/status", auth(["EDITOR"]), async (req, res) => {
  try {
    const content = await Content.findById(req.params.id);

    if (!content) {
      return res.status(404).json({
        message: "Content not found"
      });
    }

    if (content.status === "PUBLISHED") {
      return res.status(400).json({
        message: "Published content cannot be edited"
      });
    }

    content.status = req.body.status;

    await content.save();

    res.json(content);

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
});

module.exports = router;