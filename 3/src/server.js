import _ from "lodash";
import fastify from "fastify";
import getUsers from "./utils.js";

export default () => {
  const app = fastify();

  const users = getUsers();

  app.get("/users", (req, res) => {
    const page = Number(req.query.page) || 1;
    const per = Number(req.query.per) || 5;
    const offset = (page - 1) * per;
    res.send(users.slice(offset, offset + per));
  });

  return app;
};
