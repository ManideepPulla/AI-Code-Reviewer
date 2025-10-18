const generateReview = require('../services/ai.service');

module.exports.getReview = async (req, res) => {
  try {
    const { type, code = "", description = "", input = "", expectedOutput = "", constraints = "", goal = "" } = req.body;

    if (!type) {
      return res.status(400).json({ 
        error: "'type' is required.",
        details: "Accepted values: 'DSA' or 'DEVELOPMENT'" 
      });
    }

    let reviewPayload = {
      type: type.toUpperCase() === 'DEVELOPMENT' ? 'Development' : 'DSA',
      userCode: code || "",
    };

    if (reviewPayload.type === "DSA") {
      if (!description || !input || !expectedOutput || !constraints) {
        return res.status(400).json({ 
          error: "Missing required fields for DSA",
          required: ["description", "input", "expectedOutput", "constraints"]
        });
      }

      reviewPayload = {
        ...reviewPayload,
        description,
        input,
        expectedOutput,
        constraints,
      };
    } else {
      if (!goal) {
        return res.status(400).json({ 
          error: "Missing required field for Development",
          required: ["goal"]
        });
      }

      reviewPayload = { ...reviewPayload, goal };
    }

    const reviewText = await generateReview(reviewPayload);
    res.json({ review: reviewText });  // Return as JSON object
    
  } catch (err) {
    console.error("Error generating review:", err.message);
    res.status(500).json({ 
      error: "AI review failed , please try again later.",
      details: err.message
    });
  }
};