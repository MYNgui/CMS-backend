const express = require("express");
const router = express.Router();
const multer = require("multer");
const imageController = require("../controllers/imageController");

const upload = multer({ dest: "assets/images/chunk_uploads/" });

// Upload chunk
router.post("/images/uploadImage", upload.single("chunk"), imageController.uploadImageChunk);

// Get image
router.get("/images/getImage", imageController.getImage);

module.exports = router;
