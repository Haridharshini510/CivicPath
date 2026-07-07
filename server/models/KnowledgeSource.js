import mongoose from "mongoose";

const knowledgeSourceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: 300,
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: [
        "eligibility",
        "registration",
        "voting-process",
        "election-types",
        "evm-vvpat",
        "mcc",
        "timeline",
        "resources",
        "forms",
        "general",
      ],
      default: "general",
    },
    state: {
      type: String,
      default: "all", // 'all' means applies to all states
      trim: true,
    },
    sourceUrl: {
      type: String,
      trim: true,
      default: "https://eci.gov.in",
    },
    sourceName: {
      type: String,
      default: "Election Commission of India",
      trim: true,
    },
    content: {
      type: String,
      required: [true, "Content is required"],
    },
    tags: {
      type: [String],
      default: [],
    },
    verified: {
      type: Boolean,
      default: false,
    },
    lastUpdated: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Full-text search index on title, content, and tags
knowledgeSourceSchema.index({ title: "text", content: "text", tags: "text" });
// Regular indexes for filtering
knowledgeSourceSchema.index({ category: 1 });
knowledgeSourceSchema.index({ state: 1 });
knowledgeSourceSchema.index({ verified: 1 });

const KnowledgeSource = mongoose.model("KnowledgeSource", knowledgeSourceSchema);

export default KnowledgeSource;