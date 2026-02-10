const mongoose = require("mongoose");

const AnalysisSchema = new mongoose.Schema(
  {
    inputText: { type: String, required: true },
    result: {
      management_tone: {
        type: String,
        enum: ["optimistic", "cautious", "neutral", "pessimistic"],
      },
      confidence_level: {
        type: String,
        enum: ["high", "medium", "low"],
      },
      key_positives: [String],
      key_concerns: [String],
      forward_guidance: {
        revenue_outlook: String,
        margin_outlook: String,
        capex_outlook: String,
      },
      capacity_utilization_trends: String,
      growth_initiatives: [String],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Analysis", AnalysisSchema);
