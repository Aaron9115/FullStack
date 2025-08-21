var express = require('express');
const { createUser } = require('../controller/userController');
var router = express.Router();

/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});

router.get('/name', function(req, res, next) {
  res.send('My name is Aaron !!!!! Dayummmm');
});

router.get("/list, validateTokenMiddleware, getUserListController");
router.post("/create",createUser);
router.post("/login", loginUserController);

module.exports = router;
