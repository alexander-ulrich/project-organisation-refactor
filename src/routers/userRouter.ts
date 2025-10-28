import { createUser, deleteUser, getUserById, getUsers, updateUser } from '#controllers';
import { Router } from 'express';

const userRouter = Router();

userRouter.get('/', getUsers);
userRouter.post('/', createUser);
userRouter.get('/:id', getUserById);
userRouter.put('/:id', updateUser);
userRouter.delete('/:id', deleteUser);

export default userRouter;
