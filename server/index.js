const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/crud')
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log(err));

const userSchema = new mongoose.Schema({
    Name: String,
    Email: String,
    Age: Number
});

const UserModel = mongoose.model("users", userSchema);

//create user
app.post('/create', async (req, res) => {
    const user = req.body;
    const newUser = new UserModel(user);
    await newUser.save();
    res.json(user);
});

//get all users(home page)
app.get('/', async (req, res) => {
    const users = await UserModel.find();
    res.json(users);
});

//for edit user page
app.get('/getUser/:id', async (req, res) => {
    const user = await UserModel.findById(req.params.id);
    res.json(user);
});

//update user
app.put('/update/:id', async (req, res) => {
    const { id } = req.params;
    await UserModel.findByIdAndUpdate(id, req.body);
    res.json({ status: 'User Updated' });
});

//delete user
app.delete('/delete/:id', async (req, res) => {
    const { id } = req.params;
    await UserModel.findByIdAndDelete(id);
    res.json({ status: 'User Deleted' });
});

app.listen(3001, () => {
    console.log('Server running on port 3001');
});
