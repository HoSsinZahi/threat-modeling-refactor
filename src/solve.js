const { registerUser, loginUser } = require("./auth");
const { verifyToken } = require("./token");
const { createThreatModel } = require("./threatModel");
const { resetUsers } = require("./users");

async function solve() {
  resetUsers();

  const registeredUser = await registerUser({
    name: "Amina El Idrissi",
    email: "amina@example.com",
    password: "SecurePass123!"
  });

  const loginResult = await loginUser({
    email: "amina@example.com",
    password: "SecurePass123!"
  });

  const verifiedToken = verifyToken(loginResult.token);

  const threatModel = createThreatModel({
    systemName: "Student Portal",
    asset: "Student records",
    trustBoundary: "Public web app to internal API",
    threat: "Unauthorized access to grades",
    likelihood: 4,
    impact: 5,
    mitigation: "Use MFA, least privilege, and server-side authorization checks"
  });

  return {
    registeredUser,
    login: loginResult,
    verifiedToken,
    threatModel
  };
}

if (require.main === module) {
  solve()
    .then((result) => {
      console.log(JSON.stringify(result, null, 2));
    })
    .catch((error) => {
      console.error(error.message);
      process.exitCode = 1;
    });
}

module.exports = {
  solve
};
