function calculateRiskScore(likelihood, impact) {
  return likelihood * impact;
}

function getRiskLevel(riskScore) {
  if (riskScore >= 1 && riskScore <= 6) {
    return "Low";
  }

  if (riskScore >= 7 && riskScore <= 14) {
    return "Medium";
  }

  if (riskScore >= 15 && riskScore <= 25) {
    return "High";
  }

  throw new Error("Risk score must be between 1 and 25.");
}

module.exports = {
  calculateRiskScore,
  getRiskLevel
};
