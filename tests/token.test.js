const { signToken, verifyToken } = require("../src/token");

test("JWT verification", () => {
  const token = signToken({
    sub: "user_123",
    email: "user@example.com",
    name: "User"
  });

  const decoded = verifyToken(token);

  expect(decoded).toMatchObject({
    sub: "user_123",
    email: "user@example.com",
    name: "User"
  });
});
