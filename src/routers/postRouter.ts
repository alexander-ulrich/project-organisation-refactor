import { createPost, deletePost, getPostById, getPosts, updatePost } from '#controllers';
import { Router } from 'express';

const postRouter = Router();

postRouter.get('/', getPosts);
postRouter.post('/', createPost);
postRouter.get('/:id', getPostById);
postRouter.put('/:id', updatePost);
postRouter.delete('/:id', deletePost);

export default postRouter;
