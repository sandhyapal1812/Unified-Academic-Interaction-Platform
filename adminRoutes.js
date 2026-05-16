const router = require("express").Router();

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const admin = require("../controllers/adminController");

router.get(
  "/pending-events",
  auth,
  role("admin"),
  admin.pendingEvents
);

router.put(
  "/approve/:id",
  auth,
  role("admin"),
  admin.approveEvent
);

router.put(
  "/reject/:id",
  auth,
  role("admin"),
  admin.rejectEvent
);

router.get(
  "/stats",
  auth,
  role("admin"),
  admin.stats
);

module.exports = router;