import express from 'express'
import { validationResult } from 'express-validator';
const { registerValidator } = require('../validators/userValidator');
import { deleteUserController, getAllUserController, getUserByIdController, registerController, updateUserController } from '../controllers/userController';
// import { authenticateToken } from '../middlewares/authMiddleware';
// import { verifyToken } from '../middlewares/authMiddleware';

const authRouter = express.Router();
// authRouter.use(authenticateToken as express.RequestHandler);


//GET
authRouter.get('/', getAllUserController);
authRouter.get('/:id', getUserByIdController)

//POST
authRouter.post('/', registerValidator, (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    next();
}, registerController); 

//PUT
authRouter.put('/:id', updateUserController)

//DELETE
authRouter.delete('/:id', deleteUserController);

export default authRouter;