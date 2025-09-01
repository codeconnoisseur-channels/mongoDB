//Import our Model
const userModel = require("../models/userModel");

//Create User
exports.newUser = async (req, res) => {
  try {
    const { fullName, age, isMarried, gender, email, password } = req.body;

    //Check if the user already exists
    const userExist = await userModel.findOne({ email: email.toLowerCase() });
    if (userExists) {
      return res.status(400).json({
        message: `User with Email: ${email} already exists`,
      });
    }
    //Create the user document to the database
    const user = await userModel.create({
      fullName,
      age,
      gender,
      isMarried,
      email: email.toLowerCase(),
      password,
    });

    //Send a success response
    res.status(201).json({
      message: "User Added successfully",
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.allUser = async (req, res) => {
  try {
    const users = await userModel.find();
    return res.status(201).json({
      message: "Get all users available succesful",
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.oneUser = async (req, res) => {
  try {
    const { id } = req.params;
    const users = await userModel.findById(id);
    return res.status(201).json({
      message: "Get one user successfully",
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.updateUser = async (req, res) => {
  try {
    //Get the user from ther request params
    const { id } = req.params;
    const { fullName, age, isMarried, gender, email, password } = req.body;
    //Fields to update
    const user = await userModel.findById(id);
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }
    const data = {
      fullName,
      email: email?.toLowerCase(),
      age,
      isMarried,
      gender,
      password,
    };
    const updatedUser = await userModel.findByIdAndUpdate(id, data, {
      new: true,
    });
    //Send a success response
    res.status(200).json({
      message: "User updated successfully",
      data: updatedUser,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    //Get the user from thee request params
    const id = req.params.id;
    //Fields to delete
    const user = await userModel.findById(id);
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const deletedUser = await userModel.findByIdAndDelete(id);
    //Send a success response
    res.status(200).json({
      message: "User deleted successfully",
      data: deletedUser,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
