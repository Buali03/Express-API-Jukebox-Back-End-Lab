const express = require("express");
const router = express.Router();
const jukeboxController = require("../controllers/jukebox");

router.post("/new", jukeboxController.createJukebox);
router.get("/", jukeboxController.allJukebox);
router.get("/:id", jukeboxController.showJukebox);
router.delete("/:id", jukeboxController.deleteJukebox);
router.put("/:id", jukeboxController.updateJukebox);

module.exports = router;
