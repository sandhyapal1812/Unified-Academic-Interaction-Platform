const db = require("../config/db");

exports.pendingEvents = (req, res) => {
  db.query(
    "SELECT * FROM events WHERE status='pending'",
    (err, result) => {
      res.json(result);
    }
  );
};

exports.approveEvent = (req, res) => {
  db.query(
    "UPDATE events SET status='approved' WHERE id=?",
    [req.params.id],
    () => {
      res.json({
        message: "Approved"
      });
    }
  );
};

exports.rejectEvent = (req, res) => {
  db.query(
    "UPDATE events SET status='rejected' WHERE id=?",
    [req.params.id],
    () => {
      res.json({
        message: "Rejected"
      });
    }
  );
};

exports.stats = (req, res) => {
  db.query(
    "SELECT COUNT(*) as users FROM users",
    (e1, users) => {
      db.query(
        "SELECT COUNT(*) as events FROM events",
        (e2, events) => {
          db.query(
            "SELECT COUNT(*) as pending FROM events WHERE status='pending'",
            (e3, pending) => {
              res.json({
                users: users[0].users,
                events: events[0].events,
                pending: pending[0].pending
              });
            }
          );
        }
      );
    }
  );
};