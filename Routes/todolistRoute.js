const express = require('express')
const router = express.Router();
const todolistController = require('../Controllers/todolistController')
// const verifyToken = require('../middleware/verifyToken')
const passport = require('../middleware/passport')
const authentication = passport.authenticate('jwt', { session: false })

router.get('/task/admin', todolistController.getAllTask)
router.get('/task/me', authentication, todolistController.getMyTasks)
router.post('/',authentication, todolistController.createTask)
router.post('/bot', authentication, todolistController.botCreateTask)


module.exports = router