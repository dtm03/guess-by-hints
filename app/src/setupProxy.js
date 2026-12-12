const gemini = require("../../api/gemini");

module.exports = (app) => app.use("/api/gemini", gemini);
