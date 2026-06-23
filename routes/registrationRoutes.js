const express = require("express");
const {
  registerForEvent,
  getUserRegistrations,
  cancelRegistration,
} = require("../controllers/registrationController");

const router = express.Router();

router.post("/", registerForEvent);
router.get("/user/:email", getUserRegistrations);
router.put("/cancel/:id", cancelRegistration);

module.exports = router;
