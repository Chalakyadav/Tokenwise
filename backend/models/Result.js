const mongoose = require("mongoose");

const resultSchema = new mongoose.Schema({
  workloads: {
    type: Array,
    required: true
  },
  analysis: {
    type: Object,
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model("Result", resultSchema);