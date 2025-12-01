const express = require("express");
const cors = require("cors");
require("dotenv").config();
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

// resequence serial numbers after insert/delete
function resequence(callback) {
  db.query("SET @num = 0", () => {
    db.query(
      "UPDATE bearings SET serial_no = (@num := @num + 1) ORDER BY updated_at",
      callback
    );
  });
}

// ADD
app.post("/add", (req, res) => {
  const { name, size, count } = req.body;

  db.query(
    "INSERT INTO bearings(serial_no, name, size, count) VALUES (0, ?, ?, ?)",
    [name, size, count],
    (err) => {
      if (err) return res.send("ERROR");
      resequence(() => res.send("SUCCESS"));
    }
  );
});

// UPDATE
app.post("/update", (req, res) => {
  const { name, size, change } = req.body;

  db.query(
    "UPDATE bearings SET count = count + ? WHERE name = ? AND size = ?",
    [change, name, size],
    (err) => {
      if (err) return res.send("ERROR");
      res.send("SUCCESS");
    }
  );
});

// DELETE
app.post("/delete", (req, res) => {
  const { name, size } = req.body;

  db.query(
    "DELETE FROM bearings WHERE name = ? AND size = ?",
    [name, size],
    (err) => {
      if (err) return res.send("ERROR");
      resequence(() => res.send("SUCCESS"));
    }
  );
});

// LIST
app.get("/list", (req, res) => {
  db.query("SELECT * FROM bearings ORDER BY serial_no", (err, rows) => {
    if (err) return res.send("ERROR");
    res.json(rows);
  });
});

// SEARCH
app.get("/search/:size", (req, res) => {
  const size = req.params.size;

  db.query(
    "SELECT * FROM bearings WHERE size = ? ORDER BY serial_no",
    [size],
    (err, rows) => {
      if (err) return res.send("ERROR");
      res.json(rows);
    }
  );
});

app.listen(3001, () => console.log("Backend running on port 3001"));
