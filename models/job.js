const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
    title: { type: String, required: true },       // e.g., Backend Developer
    company: { type: String, required: true },     // e.g., CodeAlpha
    location: { type: String, required: true },    // e.g., Remote
    description: { type: String, required: true }, // Job details
    salary: { type: String },                      // Optional salary info
    postedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Job', jobSchema);