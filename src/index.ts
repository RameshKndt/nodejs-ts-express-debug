import { Dog } from "./Dog"

import express from 'express';
import { UserController } from './userController';

const app = express();
const userController = new UserController();

app.get('/users', (req, res) => userController.getUsers(req, res));
console.log('hello!!!')
const dog = new Dog()
dog.bark()
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
