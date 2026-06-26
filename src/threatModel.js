const { calculateRiskScore, getRiskLevel } = require("./risk");

function validateThreatModelInput(input) {
  const requiredFields = [
    "systemName",
    "asset",
    "trustBoundary",
    "threat",
    "likelihood",
    "impact",
    "mitigation"
  ];

  for (const field of requiredFields) {
    if (input[field] === undefined || input[field] === null || input[field] === "") {
      throw new Error(`${field} is required.`);
    }
  }

  if (!Number.isInteger(input.likelihood) || input.likelihood < 1 || input.likelihood > 5) {
    throw new Error("likelihood must be an integer from 1 to 5.");
  }

  if (!Number.isInteger(input.impact) || input.impact < 1 || input.impact > 5) {
    throw new Error("impact must be an integer from 1 to 5.");
  }
}

function createThreatModel(input) {
  validateThreatModelInput(input);

  const riskScore = calculateRiskScore(input.likelihood, input.impact);
  const riskLevel = getRiskLevel(riskScore);

  return {
    systemName: String(input.systemName).trim(),
    asset: String(input.asset).trim(),
    trustBoundary: String(input.trustBoundary).trim(),
    threat: String(input.threat).trim(),
    likelihood: input.likelihood,
    impact: input.impact,
    mitigation: String(input.mitigation).trim(),
    riskScore,
    riskLevel
  };
}

module.exports = {
  validateThreatModelInput,
  createThreatModel
};
