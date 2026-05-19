const express = require("express");

const mongoose = require("mongoose");

const cors = require("cors");

const app = express();

app.use(cors());

app.use(express.json());


// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/studentdb")
.then(() => {

  console.log("MongoDB Connected");

})
.catch((err) => {

  console.log(err);

});


// Schema
const studentSchema = new mongoose.Schema({

  name: String,
  age:Number,
  course: String,
  gender:String,
  studentClass:String,
  regno:Number,
  address:String,
  phone:Number
});


// Model
const Student = mongoose.model(
  "Student",
  studentSchema
);


// Home Route
app.get("/", (req, res) => {

  res.send("Server Running");

});


// Add Student API
app.post("/addstudent", async (req, res) => {

  try {

    console.log(req.body);

    const student = new Student(req.body);

    await student.save();

    res.status(200).json({

      message: "Student Added"

    });

  } catch(error) {

    console.log(error);

    res.status(500).json({

      message: error.message

    });

  }

});


// Get Students API
app.get("/students", async (req, res) => {

  const students = await Student.find();

  res.json(students);

});

app.delete("/deletestudent/:id", async (req, res) => {

    try {

        await Student.findByIdAndDelete(req.params.id);

        res.json({
            message: "Student Deleted"
        });

    } catch (error) {

        console.log(error);

    }

});
app.listen(5000, () => {

  console.log("Server Started");

});