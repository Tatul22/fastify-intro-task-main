import fastify from "fastify";

export default () => {
  const app = fastify();
  app.get("/", (req, res) => {
    res.send("Welcome to Fastify!");
  });
  return app;
};
