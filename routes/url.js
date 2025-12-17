const express = require("express");
const router = express.Router();
const {
  handleCreateShortUrl,
  handleRedirect,
  handleGetanalytics,
} = require("../controllers/url");
router.post("/", handleCreateShortUrl);

router.get("/:id", handleRedirect);

router.get("/analytics/:id", handleGetanalytics);

module.exports = router;
