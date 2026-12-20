import _ from "lodash";
import generatePosts from "../utils.js";

export default (app) => {
  const posts = generatePosts();

  app.get("/posts", (req, res) => {
    const page = Number(req.query.page) || 1;
    const per = 5;
    const currentPage = page < 1 ? 1 : page;
    const offset = (currentPage - 1) * per;
    const pagePosts = posts.slice(offset, offset + per);

    res.view("src/views/posts/index", {
      posts: pagePosts,
      page: currentPage,
      hasNextPage: offset + per < posts.length,
    });
  });

  app.get("/posts/:id", (req, res) => {
    const post = posts.find(({ id }) => id === req.params.id);

    if (!post) {
      return res.status(404).send("Page not found");
    }

    return res.view("src/views/posts/show", { post });
  });
};
