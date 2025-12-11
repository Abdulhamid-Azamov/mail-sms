import { Router } from "express";

import adminController from "../controllers/admin.controller.js";
import authController from "../controllers/auth.controller.js";
import { validator } from '../middlewares/validation-handler.js';
import adminValid from '../validation/user.validation.js'

const router = Router();

router
    .post('/', validator(adminValid.create), adminController.create)
    .post('/signin',validator(adminValid.signIn),authController.signIn)
    .post('/token', authController.getAccessToken)
    .post('/signout', authController.signOut)
    .get('/',adminController.findAll)
    .get('/:id', adminController.findOne)
    .patch('/:id',validator(adminValid.update),adminController.update)
    .delete('/:id',adminController.remove)


export default router;