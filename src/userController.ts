import { Request, Response } from 'express';

const users = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
];

export class UserController {
  public getUsers(req: Request, res: Response): void {
    res.json(users);
  }
}

