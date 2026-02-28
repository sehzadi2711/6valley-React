const express = require("express");
const router = express.Router();
const pageController = require("../controllers/pageController");

router.get("/pages", pageController.getPages);
router.get("/pages/:name", pageController.getPageByName);

module.exports = router;