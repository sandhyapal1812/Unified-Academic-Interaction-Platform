const db = require("../config/db");

exports.createEvent = (req, res) => {
  const {
    title,
    description,
    event_date,
    event_time,
    venue,
    category,
    contact
  } = req.body;

  const sql = `
  INSERT INTO events
  (title,description,event_date,event_time,
   venue,category,contact,college_id)
  VALUES(?,?,?,?,?,?,?,?)
  `;

  db.query(
    sql,
    [
      title,
      description,
      event_date,
      event_time,
      venue,
      category,
      contact,
      req.user.id
    ],
    (err) => {
      if (err) return res.json(err);

      res.json({
        message: "Event created"
      });
    }
  );
};

exports.getApprovedEvents = (req, res) => {
  db.query(
    `
    SELECT events.*, users.full_name
    FROM events
    JOIN users
    ON users.id=events.college_id
    WHERE status='approved'
    `,
    (err, result) => {
      res.json(result);
    }
  );
};

exports.myEvents = (req, res) => {
  db.query(
    "SELECT * FROM events WHERE college_id=?",
    [req.user.id],
    (err, result) => {
      res.json(result);
    }
  );
};