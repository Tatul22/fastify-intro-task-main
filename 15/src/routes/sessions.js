import generateUsers, { decrypt } from "../utils.js";

export default (app) => {
  const users = generateUsers();

  app.get("/sessions/new", (req, res) => {
    res.view("src/views/sessions/new");
  });

  app.post("/sessions", (req, res) => {
    const { username, password } = req.body;
    const user = users.find((item) => item.username === username);

    if (!user || decrypt(user.password) !== password) {
      res.view("src/views/sessions/new", { error: "Wrong username or password" });
      return;
    }

    req.session.username = user.username;
    res.redirect("/");
  });

  app.post("/sessions/delete", (req, res) => {
    req.session.destroy();
    res.redirect("/");
  });
};
