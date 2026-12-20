export default (db) => {
  db.run(
    "CREATE TABLE products (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT, description TEXT, price INTEGER)"
  );
};
