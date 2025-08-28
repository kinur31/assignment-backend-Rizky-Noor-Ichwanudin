import express from 'express'
import { createPostController, deletePostController, getAllPostController, getPostByIdController, updatePostController } from '../controllers/postController';

const router = express.Router();

//GET
router.get('/', getAllPostController);
router.get('/:id', getPostByIdController);

// POST
router.post('/:id', createPostController);

// PUT
router.put('/:id', updatePostController)

// DELETE 
router.delete('/:id', deletePostController)

export default router;
