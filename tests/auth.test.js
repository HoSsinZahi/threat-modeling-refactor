const bcrypt = require("bcryptjs");
const { registerUser, loginUser } = require("../src/auth");
const { resetUsers, users } = require("../src/users");
const { verifyToken } = require("../src/token");

beforeEach(() => {
  resetUsers();
});

test("successful registration", async () => {
  const user = await registerUser({
    name: "Sara",
    email: "sara@example.com",
    password: "Password123!"
  });

  expect(user).toMatchObject({
    name: "Sara",
    email: "sara@example.com"
  });
  expect(users).toHaveLength(1);
  expect(users[0].passwordHash).toBeDefined();
  expect(await bcrypt.compare("Password123!", users[0].passwordHash)).toBe(true);
});

test("duplicate email rejection", async () => {
  await registerUser({
    name: "Sara",
    email: "sara@example.com",
    password: "Password123!"
  });

  await expect(
    registerUser({
      name: "Sara 2",
      email: "sara@example.com",
      password: "Password123!"
    })
  ).rejects.toThrow("Email already exists.");
});

test("successful login", async () => {
  await registerUser({
    name: "Sara",
    email: "sara@example.com",
    password: "Password123!"
  });

  const result = await loginUser({
    email: "sara@example.com",
    password: "Password123!"
  });

  expect(result.user).toMatchObject({
    name: "Sara",
    email: "sara@example.com"
  });
  expect(result.token).toEqual(expect.any(String));
  expect(verifyToken(result.token)).toMatchObject({
    email: "sara@example.com",
    name: "Sara"
  });
});
