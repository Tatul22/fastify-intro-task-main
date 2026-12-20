import { generateToken, buildIdGenerator } from "../utils.js";

export default (app) => {
  const users = [];

  const generateId = buildIdGenerator();

  app.get("/users/new", (req, res) => res.view("src/views/users/new"));

  app.post("/users", (req, res) => {
    const token = generateToken();
    const user = {
      id: generateId(),
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      email: req.body.email,
      token,
    };

    users.push(user);

    res.setCookie("token", token, { path: "/" });
    res.redirect(`/users/${user.id}`);
  });

  app.get("/users/:id", (req, res) => {
    const user = users.find(({ id }) => id === req.params.id);
    const token = req.cookies.token;

    if (!user || user.token !== token) {
      res.status(404).send("User not found");
      return;
    }

    res.view("src/views/users/show", { user });
  });
};
