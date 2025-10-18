const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY);

async function generateReview(payload) {
  const { type, userCode, description, input, expectedOutput, constraints, goal } = payload;
  
  // Model selection based on type
  const modelName = type === "DSA" 
    ? "gemini-1.5-flash" 
    : "gemini-1.5-flash";

  const model = genAI.getGenerativeModel({ model: modelName });

  // Create prompt based on type
  let prompt = "";
  
  if (type === "DSA") {
    prompt = `You are an expert AI code reviewer specializing in Data Structures and Algorithms. Please provide detailed feedback on the following solution:
    
**Problem Description:**
${description}

**Input Format:**
${input}

**Expected Output:**
${expectedOutput}

**Constraints:**
${constraints}

**User's Solution:**
${userCode || "No code provided"}

Provide analysis on:
1. Correctness and efficiency (Big O)
2. Edge case handling
3. Code readability
4. Alternative approaches
5. Potential improvements
6. Best practices adherence
7. provide the optimal code solution if possible
8. Provide simple ,Better and Optimal solution codes `;
    
  } else {
    prompt = `You are an expert AI code reviewer specializing in Software Development. Please provide detailed feedback:

**Project Goal:**
${goal}

**User's Implementation:**
${userCode || "No code provided"}

Provide analysis on:
1. Functional correctness
2. Code structure and organization
3. Best practices adherence
4. Error handling
5. Security considerations
6. Potential optimizations
6. Best practices adherence
7. provide the optimal code solution if possible`;
  }

  try {
    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (error) {
    console.error("Gemini API error:", error);
    throw new Error("Failed to generate review: " + error.message);
  }
}

module.exports = generateReview;