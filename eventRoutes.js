const router = require("express").Router();

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const event = require("../controllers/eventController");

router.get("/", event.getApprovedEvents);

router.post(
  "/create",
  auth,
  role("college"),
  event.createEvent
);

router.get(
  "/my-events",
  auth,
  role("college"),
  event.myEvents
);

module.exports = router;