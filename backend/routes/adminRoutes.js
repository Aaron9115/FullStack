var express = require("express");
const {
  createQuestionSetController,
} = require("../controller/adminController");
const { validateTokenMiddleware } = require("../MiddleWare/AuthMiddleware");
const { adminOnlyMiddleware } = require("../MiddleWare/RoleMiddleware");
var router = express.Router();

router.post(
  "/questionset/create",
  validateTokenMiddleware,
  adminOnlyMiddleware,
  createQuestionSetController
);

module.exports = router;