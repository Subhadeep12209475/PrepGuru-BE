import mongoose from "mongoose";

const exampleSchema = new mongoose.Schema({
  input: String,
  output: String,
  explanation: String
});

const problemSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true, unique: true },

    title: { type: String, required: true },
    topic: { type: String, required: true },

    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      required: true
    },

    description: { type: String, required: true },

    examples: [exampleSchema],

    constraints: [String],

    followUp: String,

    topics: [String],        // Array, Hash Table, etc
    companies: [String],     // Google, Amazon, etc
    hints: [String],

    acceptance: String,      // "56.8%"
    solvedCount: Number,

    starterCode: {
      java: String,
      cpp: String,
      python: String
    }
  },
  { timestamps: true }
);

export default mongoose.model("Problem", problemSchema);
