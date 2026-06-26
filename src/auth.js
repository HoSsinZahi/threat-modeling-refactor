const bcrypt = require("bcryptjs");
const { addUser, findUserByEmail } = require("./users");
const { signToken } = require("./token");

function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

function validateRegistrationInput({ name, email, password }) {
  if (!name || !String(name).trim()) {
    throw new Error("name is required.");
  }

  if (!email || !String(email).trim()) {
    throw new Error("email is required.");
  }

  if (!password || !String(password).trim()) {
    throw new Error("password is required.");
  }
}

async function registerUser({ name, email, password }) {
  validateRegistrationInput({ name, email, password });

  const normalizedEmail = normalizeEmail(email);
  const existingUser = findUserByEmail(normalizedEmail);

  if (existingUser) {
    throw new Error("Email already exists.");
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const user = {
    id: `user_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    name: String(name).trim(),
    email: normalizedEmail,
    passwordHash,
    createdAt: new Date().toISOString()
  };

  addUser(user);

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    createdAt: user.createdAt
  };
}

async function loginUser({ email, password }) {
  if (!email || !String(email).trim()) {
    throw new Error("email is required.");
  }

  if (!password || !String(password).trim()) {
    throw new Error("password is required.");
  }

  const normalizedEmail = normalizeEmail(email);
  const user = findUserByEmail(normalizedEmail);

  if (!user) {
    throw new Error("Invalid email or password.");
  }

  const passwordMatches = await bcrypt.compare(password, user.passwordHash);

  if (!passwordMatches) {
    throw new Error("Invalid email or password.");
  }

  const token = signToken({
    sub: user.id,
    email: user.email,
    name: user.name
  });

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email
    }
  };
}

module.exports = {
  registerUser,
  loginUser
};
