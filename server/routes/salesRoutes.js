const express = require("express");

const {
 generateReport
} = require("../controllers/salesController");

const router = express.Router();

router.post("/generate", generateReport);

module.exports = router;