const { createThreatModel } = require("../src/threatModel");

test("threat model creation", () => {
  const model = createThreatModel({
    systemName: "Payroll System",
    asset: "Employee salaries",
    trustBoundary: "HR portal to payroll API",
    threat: "Privilege escalation",
    likelihood: 3,
    impact: 4,
    mitigation: "Enforce role-based access control"
  });

  expect(model).toMatchObject({
    systemName: "Payroll System",
    asset: "Employee salaries",
    trustBoundary: "HR portal to payroll API",
    threat: "Privilege escalation",
    likelihood: 3,
    impact: 4,
    mitigation: "Enforce role-based access control",
    riskScore: 12,
    riskLevel: "Medium"
  });
});

test("invalid threat model rejection", () => {
  expect(() =>
    createThreatModel({
      systemName: "Payroll System",
      asset: "Employee salaries",
      trustBoundary: "HR portal to payroll API",
      threat: "Privilege escalation",
      likelihood: 6,
      impact: 4,
      mitigation: "Enforce role-based access control"
    })
  ).toThrow("likelihood must be an integer from 1 to 5.");
});
