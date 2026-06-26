const users = [];

function resetUsers() {
  users.length = 0;
}

function findUserByEmail(email) {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  return users.find((user) => user.email === normalizedEmail) || null;
}

function addUser(user) {
  users.push(user);
  return user;
}

module.exports = {
  users,
  resetUsers,
  findUserByEmail,
  addUser
};
