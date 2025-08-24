const express= require('express');
const router=express.Router();
const crud_controller=require('../controllers/crud_controller');

router.get('/', crud_controller.getUsers);
router.get('/:id' , crud_controller.getUsersbyID);
router.post('/add_user', crud_controller.adduser);
router.put('/updateuser',crud_controller.updateuser);
module.exports=router;