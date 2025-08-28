import express from 'express'
import { validationResult } from 'express-validator';
const { registerValidator } = require('../validators/userValidator');
import { deleteUserController, getAllUserController, getUserByIdController, registerController, updateUserController } from '../controllers/userController';
// import { authenticateToken } from '../middlewares/authMiddleware';
// import { verifyToken } from '../middlewares/authMiddleware';

const router = express.Router();
// router.use(authenticateToken as express.RequestHandler);

//GET
router.get('/', getAllUserController);
router.get('/:id', getUserByIdController)

//POST
router.post('/', registerValidator, (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    next();
}, registerController); 

//PUT
router.put('/:id', updateUserController)

//DELETE
router.delete('/:id', deleteUserController);

export default router;