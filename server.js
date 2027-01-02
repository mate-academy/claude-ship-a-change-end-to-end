const express = require("express");

const usersRoutes = require("./routes/users");
const healthRoutes = require("./routes/health");

const app = express();

app.use(express.json());

app.use("/users", usersRoutes);
app.use("/health", healthRoutes);

// Body parsing errors: answer in JSON instead of Express's HTML stack trace
app.use((err, req, res, next) => {
  if (!err.type || !(err.status < 500)) {
    return next(err);
  }

  const error =
    err.type === "entity.parse.failed"
      ? "Request body must be valid JSON"
      : err.message;
  res.status(err.status).json({ error });
});

const PORT = process.env.PORT || 3000;

// Only start the server when this file is run directly (e.g. `npm run dev`),
// so the tests can import `app` without opening a real port.
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`API listening on http://localhost:${PORT}`);
  });
}

module.exports = app;
