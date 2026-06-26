const { solve } = require("../src/solve");
const { resetUsers, users } = require("../src/users");
const { verifyToken } = require("../src/token");

beforeEach(() => {
  resetUsers();
});

test("solve full workflow", async () => {
  const result = await solve();

  expect(result.registeredUser).toMatchObject({
    name: "Amina El Idrissi",
    email: "amina@example.com"
  });

  expect(result.login.user).toMatchObject({
    name: "Amina El Idrissi",
    email: "amina@example.com"
  });

  expect(verifyToken(result.login.token)).toMatchObject({
    email: "amina@example.com",
    name: "Amina El Idrissi"
  });

  expect(result.threatModel).toMatchObject({
    systemName: "Student Portal",
    riskScore: 20,
    riskLevel: "High"
  });

  expect(users).toHaveLength(1);
});
