//Import Express
const express = require("express");
//Instantiate DB
require("./config/database");
//Import Router
const userRouter = require("./routes/userRouter");
//Define PORT
const port = process.env.PORT;
//Use express bodyparser
const app = express();
app.use(express.json());
//Use router
app.use(userRouter);

//Listen to PORT
app.listen(port, () => {
  console.log(`Server is running on PORT: ${port}`);
});
