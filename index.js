import express from "express";
import bodyParser from "body-parser";
import pg from "pg";

const app = express();
const port = 3000;

const db = new pg.Client ({
  user: "postgres",
  host: "localhost",
  database: "permalist",
  password: "abrama_2005",
  port: 5432
});

db.connect();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", async (req, res) => {
  try {
    const data = await db.query("Select * from items order by id asc;");
    res.render("index.ejs", {
      listTitle: "Today",
      listItems: data.rows,
    });    
  } catch (err) {
    console.log(err);
  }
});

app.post("/add", async (req, res) => {
  try {
    const item = req.body.newItem;
    await db.query("Insert into items (title) values ($1);", [item]);
    res.redirect("/");
  } catch (err) {
    console.log(err);
  }

});

app.post("/edit", async (req, res) => {
  try {
    const item = req.body.updatedItemTitle;
    const itemId = req.body.updatedItemId;
    await db.query("Update items set title = $1 where id = $2;", [item, itemId]);
    res.redirect("/"); 
  } catch (err) {
    console.log(err);
  }

});

app.post("/delete", async(req, res) => {
  try {
    const itemId = req.body.deleteItemId;
    await db.query("Delete from items where id=$1;", [itemId]);
    res.redirect("/"); 
  } catch (err) {
    console.log(err);
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
