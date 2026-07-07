const mongoose = require("mongoose");

const mongoose = require("mongoose");

const aiPredictionSchema = new mongoose.Schema(
{
    vendorId: {
        type: String,
        required: true
    },

    predictionType: {
        type: String,
        required: true
    },

    riskLevel: {
        type: String,
        enum: ["Low", "Medium", "High"],
        required: true
    },

    confidenceScore: {
        type: Number,
        required: true
    },

    recommendation: {
        type: String,
        required: true
    },

    generatedAt: {
        type: Date,
        default: Date.now
    }

},
{
    collection: "ai_predictions"
});

const AIPrediction = mongoose.model("AIPrediction",aiPredictionSchema);

module.exports = AIPrediction;