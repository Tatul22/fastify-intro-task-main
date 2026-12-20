import fastify from "fastify";
import view from "@fastify/view";
import pug from "pug";
import formbody from "@fastify/formbody";
import yup from "yup";
import { generateId } from "./utils.js";

export default async () => {
  const app = fastify();

  const articles = [];

  await app.register(view, { engine: { pug } });
  await app.register(formbody);

  app.get("/", (req, res) => res.view("src/views/index"));

  app.get("/articles", (req, res) => {
    res.view("src/views/articles/index", { articles });
  });

  app.get("/articles/new", (req, res) => {
    res.view("src/views/articles/new", { errors: [] });
  });

  app.post("/articles", (req, res) => {
    const { title, text } = req.body;
    const errors = [];

    if (!title || title.length < 2) {
      errors.push("Название не должно быть короче двух символов");
    }
    if (!text || text.length < 10) {
      errors.push("Статья должна быть не короче 10 символов");
    }
    if (articles.some((article) => article.title === title)) {
      errors.push("Статья с таким названием уже существует");
    }

    if (errors.length > 0) {
      return res.view("src/views/articles/new", { title, text, errors });
    }

    const article = {
      id: generateId(),
      title,
      text,
    };

    articles.push(article);
    return res.redirect("/articles");
  });

  app.get("/articles/:id", (req, res) => {
    const article = articles.find(({ id }) => id === req.params.id);

    if (!article) {
      return res.status(404).send("article not found");
    }

    return res.view("src/views/articles/show", { article });
  });

  return app;
};
