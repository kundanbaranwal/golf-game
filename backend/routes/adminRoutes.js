const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");
const adminController = require("../controllers/adminController");

router.get("/users", auth, admin, adminController.getUsersWithSubscription);
router.put("/users/:id", auth, admin, adminController.updateUser);
router.get("/users/:id/scores", auth, admin, adminController.getUserScores);
router.put("/scores/:id", auth, admin, adminController.adminUpdateScore);

router.patch("/users/:id/block", auth, admin, adminController.setUserBlocked);
router.get("/reports", auth, admin, adminController.getReports);
router.patch(
  "/users/:id/subscription",
  auth,
  admin,
  adminController.setUserSubscriptionStatus,
);

module.exports = router;
