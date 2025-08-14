const { Schema, model } = require("mongoose");

const jukeboxSchmea = new Schema({
  title: {
    type: String,
    required: true,
  },
  artist: {
    type: String,
    required: true,
  },
});

const Jukebox = model("Jukebox", jukeboxSchmea);

module.exports = Jukebox;
