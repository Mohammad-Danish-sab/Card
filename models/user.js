const { name } = require("ejs");
const mongoose = require("mongoose");

mongoose.connect(
  "mongodb+srv://<username>:TFQBsAlAmKMz8i6Q@cluster0.yoxyflw.mongodb.net/"
); 
const userSchema = mongoose.Schema({
  username: String,
  name: String,
  age: Number,
  email: String,
  password: String,
  profilepic: {
    type: String,
    default: "default.png"
  },
  posts: [{ type: mongoose.Schema.Types.ObjectId, ref: "post" }],
});

module.exports = mongoose.model("user", userSchema);
