// A tiny in-memory data store. It stands in for a real database so the
// project stays easy to run. Data is not persisted — it resets every time
// the server restarts.

let users = [
  { id: 1, name: "Ada Lovelace", email: "ada@example.com" },
  { id: 2, name: "Alan Turing", email: "alan@example.com" },
];

let nextId = 3;

// Helpers return copies so callers can't mutate the store's internal state.
function getAllUsers() {
  return users.map((user) => ({ ...user }));
}

function getUserById(id) {
  const user = users.find((u) => u.id === id);
  return user ? { ...user } : undefined;
}

function createUser({ name, email }) {
  const user = { id: nextId, name, email };
  nextId += 1;
  users.push(user);
  return { ...user };
}

// Replaces name and email of an existing user. Returns the updated user,
// or undefined if no user has that id. The id itself never changes.
function updateUser(id, { name, email }) {
  const user = users.find((u) => u.id === id);
  if (!user) {
    return undefined;
  }
  user.name = name;
  user.email = email;
  return { ...user };
}

module.exports = { getAllUsers, getUserById, createUser, updateUser };
