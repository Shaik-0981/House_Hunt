const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");

const {
    addProperty,
    getProperties,
    deleteProperty,
    updateProperty
} = require("../controllers/propertyController");

router.post("/", upload.single("image"), addProperty);

router.get("/", getProperties);

router.put("/:id", updateProperty);

router.delete("/:id", deleteProperty);

module.exports = router;