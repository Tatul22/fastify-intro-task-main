export default (app, db) => {
  app.get("/products/new", (req, res) => {
    res.view("src/views/products/new");
  });

  app.get("/products", (req, res) => {
    db.all("SELECT * FROM products", (err, rows) => {
      res.view("src/views/products/index", { products: rows });
    });
  });

  app.post("/products", (req, res) => {
    const { title, description, price } = req.body;
    db.run(
      "INSERT INTO products (title, description, price) VALUES (?, ?, ?)",
      [title, description, Number(price)],
      () => {
        res.redirect("/products");
      }
    );
  });

  app.get("/products/:id", (req, res) => {
    db.get("SELECT * FROM products WHERE id = ?", [req.params.id], (err, row) => {
      if (err || !row) {
        res.status(404).send("Product not found");
        return;
      }
      res.view("src/views/products/show", { product: row });
    });
  });
};
