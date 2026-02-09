const users = [];

export const getAllUsers = (req, res) => {
  res.json({ users: users });
};

export const createUser = (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }

  const new_users = {
    id: users.length + 1,
    name,
    email,
  };

  users.push(new_users);
  res
    .status(201)
    .json({ message: 'User created successfully', user: new_users });
};
