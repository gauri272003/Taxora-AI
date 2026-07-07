const mongoose = require("mongoose");//importing the mongoose library to interact with MongoDB



const vendorLocationSchema = new mongoose.Schema(
{
    vendorId: {
        type: String,
        required: true
    },

    latitude: {
        type: Number,
        required: true
    },

    longitude: {
        type: Number,
        required: true
    },

    address: {
        type: String,
        required: true
    },

    reason: {
        type: String,
        required: true
    },

    verified: {
        type: Boolean,
        default: false
    },

    updatedBy: {
        type: String,
        required: true
    }

},
{
    timestamps: true
});

const VendorLocation = mongoose.model("VendorLocation",vendorLocationSchema);

module.exports = VendorLocation;