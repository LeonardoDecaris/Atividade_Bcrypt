const users = [];
let lastId = 0;

function addUser(user) {
    lastId += 1;
    const newUser = {
        id: lastId,
        username: user.username,
        name: user.name,
        email: user.email,
        passwordHash: user.passwordHash
    };
    users.push(newUser);
    return newUser;
}

function findByUsername(username) {
    return users.find(u => u.username === username) || null;
}

function getAll() {
    return users.slice();
}

function findById(id) {
    return users.find(u => u.id === Number(id)) || null;
}

module.exports = {
    addUser,
    findByUsername,
    getAll,
    findById
};