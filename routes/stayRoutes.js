const express = require("express");
const router = express.Router();

const stayHandler = require("../handlers/stayHandler");

router.get("/", stayHandler.getAllStays);
router.get("/:id", stayHandler.getStayById);
router.post("/", stayHandler.createStay);

module.exports = router;