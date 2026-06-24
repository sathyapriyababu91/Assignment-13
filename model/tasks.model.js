const mongoose = require("mongoose");


const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    amount: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: ["In Stock", "Limited Stock", "Out of Stock"],
        default: "In Stock",
        required: true
    }
});


const Tasks = mongoose.model("tasks", taskSchema);
module.exports = Tasks;