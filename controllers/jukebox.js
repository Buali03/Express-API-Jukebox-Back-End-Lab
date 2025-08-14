const Jukebox = require("../models/jukebox");
async function createJukebox(req, res) {
  try {
    const createdJukebox = await Jukebox.create(req.body);
    res.status(201).json(createdJukebox);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
async function allJukebox(req, res) {
  try {
    const allJukebox = await Jukebox.find();
    if (allJukebox.length > 0) {
      res.status(200).json(allJukebox);
    } else {
      res.sendStatus(204);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

async function showJukebox(req, res) {
  try {
    const foundJukebox = await Jukebox.findById(req.params.id);
    if (foundJukebox) {
      res.status(200).json(foundJukebox);
    } else {
      res.sendStatus(404);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

async function deleteJukebox(req, res) {
  try {
    const deletedJukebox = await Jukebox.findByIdAndDelete(req.params.id);
    if (deletedJukebox) {
      res.status(200).json(deletedJukebox);
    } else {
      res.sendStatus(404);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

async function updateJukebox(req, res) {
  try {
    const updateJukebox = await Jukebox.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );
    if (updateJukebox) {
      res.status(200).json(updateJukebox);
    } else {
      res.sendStatus(404);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

module.exports = {
  createJukebox,
  allJukebox,
  showJukebox,
  deleteJukebox,
  updateJukebox,
};
