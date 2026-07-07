const mongoose = require("mongoose");//importing the mongoose library to interact with MongoDB

const vendorSchema = new mongoose.Schema(// Defining the schema for the Vendor model using mongoose.Schema
{
    vendorId: {
        type: String,
        required: true,
        unique: true
    },

    fullName: {
        type: String,
        required: true
    },

    phone: {
        type: String,
        required: true
    },

    email: {
        type: String
    },

    shopName: {
        type: String,
        required: true
    },

    businessType: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    ward: {
        type: String,
        required: true
    },

    city: {
        type: String,
        required: true
    },

    address: {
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

    qrCode: {
        type: String
    },

    photo: {
        type: String
    },

    status: {
        type: String,
        enum: ["Active", "Inactive", "Suspended"],
        default: "Active"
    },

    createdBy: {
        type: String,
        required: true
    },

    updatedBy: {
        type: String
    }

},
{
    timestamps: true
});

const Vendor = mongoose.model("Vendor", vendorSchema);// Creating a mongoose model named "Vendor" using the defined schema

module.exports = Vendor;// Exporting the Vendor model so it can be used in other parts of the application