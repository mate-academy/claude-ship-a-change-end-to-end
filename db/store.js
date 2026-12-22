let nextId = 2;
const users = [{ id: 1, name: "Ada Lovelace", email: "ada@example.com" }];

function getAllUsers() {
  return users;
}

function getUserById(id) {
  return users.find((u) => u.id === id);
}

function createUser({ name, email }) {
  const user = { id: nextId, name, email };
  nextId += 1;
  users.push(user);
  return user;
}

function updateUser(id, { name, email }) {
  const user = users.find((u) => u.id === id);
  if (!user) {
    return null;
  }

  user.name = name;
  user.email = email;
  return user;
}

module.exports = { getAllUsers, getUserById, createUser, updateUser };
