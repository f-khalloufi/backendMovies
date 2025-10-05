const db = require("../db");

// Get all movies
exports.getAllMovies = (req, res) => {
  db.query("SELECT * FROM movies", (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
};

// Get one movie by ID
exports.getMovieById = (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM movies WHERE id = ?", [id], (err, results) => {
    if (err) return res.status(500).send(err);
    if (results.length === 0) return res.status(404).json({ message: "Movie not found" });
    res.json(results[0]);
  });
};

// Add a new movie
exports.addMovie = (req, res) => {
  const { title, year, type, image, author, description } = req.body;
  const sql = "INSERT INTO movies (title, year, type, image, author, description) VALUES (?, ?, ?, ?, ?, ?)";
  db.query(sql, [title, year, type, image, author, description], (err, result) => {
    if (err) return res.status(500).send(err);
    res.status(201).json({ message: "Movie added successfully", id: result.insertId });
  })
}
// Update a movie
exports.updateMovie = (req, res) => {
  const { id } = req.params;
  const { title, year, type, image, author, description } = req.body;
  const sql = "UPDATE movies SET title=?, year=?, type=?, image=?, author=?, description=? WHERE id=?"
  db.query(sql, [title, year, type, image, author, description, id], (err) => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Movie updated successfully" })
  })
}
// Delete a movie
exports.deleteMovie = (req, res) => {
  const { id } = req.params
  db.query("DELETE FROM movies WHERE id=?", [id], (err) => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Movie deleted successfully" })
  })
}
