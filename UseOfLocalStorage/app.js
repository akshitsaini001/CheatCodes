const express = require("express");
const app = express();
const PORT = 8080;


const path = require("path");
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));

app.use(express.static("public"));
app.use(express.static(path.join(__dirname, "public")));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// getting-started.js
const mongoose = require("mongoose");

main()
  .then(() => {
    console.log("Connected to Database");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/Revision");
}
const Item = require("./models/item.js");
const Cart = require("./models/order.js");



app.get("/get", async(req, res) => {
  const items = await Item.find({})
  res.render("index.ejs" , {items});
});

app.post("/new" , async(req , res)=>{
  const {name , price , description} = req.body
  const new_item = new Item({
    name:name,
    description:description,
    price:price
  })

  await new_item.save()
  console.log("item saved ---- " + new_item)
  res.redirect("/get")
})




app.get('/cart' , async(req , res)=>{
  res.render("cart.ejs")
})


app.post("/order", async (req, res) => {
  try {
    const items = JSON.parse(req.body.items);

    const order = new Cart({
      items: items
    });

    await order.save();

    res.status(201).json({
      success: true,
      message: "Order placed successfully"
    });

  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: "Failed to place order"
    });
  }
});





app.listen(PORT, () => {
  console.log(`App is listening on the port ${PORT}`);
});
