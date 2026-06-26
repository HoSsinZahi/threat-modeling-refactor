const { calculateRiskScore, getRiskLevel } = require("../src/risk");

test("risk score calculation", () => {
  expect(calculateRiskScore(4, 5)).toBe(20);
});

test("risk level calculation", () => {
  expect(getRiskLevel(5)).toBe("Low");
  expect(getRiskLevel(10)).toBe("Medium");
  expect(getRiskLevel(20)).toBe("High");
});
