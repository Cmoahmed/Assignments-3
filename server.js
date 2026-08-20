const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const port = 3000;
const usersFile = path.join(__dirname, 'users.json');

app.use(express.json());

function getUsers() {
  try {
    return JSON.parse(fs.readFileSync(usersFile, 'utf8'));
  } catch (error) {
    return [];
  }
}

function saveUsers(users) {
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
}

function isValidUserData(user, requireAllFields) {
  const fields = ['name', 'age', 'email'];

  if (requireAllFields && fields.some((field) => user[field] === undefined)) {
    return false;
  }

  if (user.name !== undefined && (typeof user.name !== 'string' || user.name.trim() === '')) {
    return false;
  }

  if (user.age !== undefined && (!Number.isFinite(user.age) || user.age < 0)) {
    return false;
  }

  if (user.email !== undefined && (typeof user.email !== 'string' || user.email.trim() === '')) {
    return false;
  }

  return true;
}

// Question 1
app.post('/user', (req, res) => {
  if (!req.body || !isValidUserData(req.body, true)) {
    return res.status(400).json({ message: 'Invalid user data.' });
  }

  const users = getUsers();
  const emailExists = users.some((user) => user.email.toLowerCase() === req.body.email.toLowerCase());

  if (emailExists) {
    return res.status(409).json({ message: 'Email already exists.' });
  }

  const newId = users.length === 0 ? 1 : Math.max(...users.map((user) => user.id)) + 1;
  users.push({
    id: newId,
    name: req.body.name.trim(),
    age: req.body.age,
    email: req.body.email.trim()
  });
  saveUsers(users);

  return res.status(201).json({ message: 'User added successfully.' });
});

// Question 2
app.patch('/user/:id', (req, res) => {
  const id = Number(req.params.id);
  const fields = ['name', 'age', 'email'];
  const requestedFields = fields.filter((field) => req.body && req.body[field] !== undefined);

  if (!Number.isInteger(id) || requestedFields.length === 0 || !isValidUserData(req.body, false)) {
    return res.status(400).json({ message: 'Invalid update data.' });
  }

  const users = getUsers();
  const user = users.find((item) => item.id === id);

  if (!user) {
    return res.status(404).json({ message: 'User ID not found.' });
  }

  if (req.body.email) {
    const emailExists = users.some((item) => item.id !== id && item.email.toLowerCase() === req.body.email.toLowerCase());
    if (emailExists) {
      return res.status(409).json({ message: 'Email already exists.' });
    }
    user.email = req.body.email.trim();
  }

  if (req.body.name !== undefined) {
    user.name = req.body.name.trim();
  }

  if (req.body.age !== undefined) {
    user.age = req.body.age;
  }

  saveUsers(users);
  const updatedFields = requestedFields.join(', ');
  return res.json({ message: `User ${updatedFields} updated successfully.` });
});

// Question 3
app.delete('/user/:id', (req, res) => {
  const id = Number(req.params.id);
  const users = getUsers();
  const userIndex = users.findIndex((user) => user.id === id);

  if (!Number.isInteger(id) || userIndex === -1) {
    return res.status(404).json({ message: 'User ID not found.' });
  }

  users.splice(userIndex, 1);
  saveUsers(users);
  return res.json({ message: 'User deleted successfully.' });
});

// Question 4
app.get('/user/getByName', (req, res) => {
  if (typeof req.query.name !== 'string' || req.query.name.trim() === '') {
    return res.status(400).json({ message: 'Invalid name.' });
  }

  const users = getUsers();
  const user = users.find((item) => item.name.toLowerCase() === req.query.name.trim().toLowerCase());

  if (!user) {
    return res.status(404).json({ message: 'User name not found.' });
  }

  return res.json(user);
});

// Question 5
app.get('/user', (req, res) => {
  return res.json(getUsers());
});

// Question 6
app.get('/user/filter', (req, res) => {
  const minAge = Number(req.query.minAge);

  if (!Number.isFinite(minAge)) {
    return res.status(400).json({ message: 'Invalid minimum age.' });
  }

  const users = getUsers();
  const matchingUsers = users.filter((user) => user.age >= minAge);

  if (matchingUsers.length === 0) {
    return res.status(404).json({ message: 'no user found' });
  }

  return res.json(matchingUsers);
});

// Question 7
app.get('/user/:id', (req, res) => {
  const id = Number(req.params.id);
  const user = getUsers().find((item) => item.id === id);

  if (!Number.isInteger(id) || !user) {
    return res.status(404).json({ message: 'User not found.' });
  }

  return res.json(user);
});

app.use((error, req, res, next) => {
  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    return res.status(400).json({ message: 'Invalid JSON.' });
  }

  return next(error);
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
