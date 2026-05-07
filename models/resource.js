const mongoose = require('mongoose');

const ResourceSchema = new mongoose.Schema({

    title:
    {
        type: String,
        required: true,
        trim: true
    },

    url:
    {
        type: String,
        required: true
    },

    category:
    {
        type: String,
        default: 'General'
    },

    description:
    {
        type: String
    },
    // Added for personal notes
    tags: [String],

}, { timestamps: true });

module.exports = mongoose.model('Resource', ResourceSchema);