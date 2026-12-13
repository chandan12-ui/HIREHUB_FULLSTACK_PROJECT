import { User } from "../models/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import getDataUri from "../utils/dataUri.js";
import cloudinary from "../utils/cloudinary.js";


export const register = async (req, res) => {
  try {
    const { fullName, email, phoneNumber, password, role } = req.body;
    const file = req.file;

   
    if (!fullName || !email || !phoneNumber || !password || !role) {
      return res.status(400).json({
        message: "Something is Missing",
        success: false,
      });
    }

   
    const user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({
        message: "User Already exist With This Email",
        success: false,
      });
    }

   
    let profileData = {};
    let profilePhoto = "";

   
    if (file) {
      const fileUri = getDataUri(file);
      const cloudResponse = await cloudinary.uploader.upload(fileUri.content, {
        resource_type: "auto",
      });
      profilePhoto = cloudResponse.secure_url;
    }

   
    const hashPasword = await bcrypt.hash(password, 10);

  
    const newUSer = await User.create({
      fullName,
      email,
      phoneNumber,
      password: hashPasword,
      role,
      profile: {
        profilePhoto: profilePhoto, 
      },
    });

    return res.status(201).json({
      message: "Account created successfully",
      success: true,
    });
  } catch (error) {
    console.error("Register error:", error);
    return res.status(400).json({
      message: "Something went wrong",
      success: false,
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
      return res.status(400).json({
        message: "Something is Missing",
        success: false,
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "Incorrect email or password",
        success: false,
      });
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);

    if (!isPasswordMatch) {
      return res.status(400).json({
        message: "Incorrect email or password",
        success: false,
      });
    }

    if (role !== user.role) {
      return res.status(400).json({
        message: "Account doesn't exist with Current Role",
        success: false,
      });
    }

    const token = jwt.sign(
      { userId: user._id }, 
      process.env.SECRET_KEY, 
      { expiresIn: "1d" } 
    );

    let safeUser = {
      _id: user._id,
      fullName: user.fullName,
      email: user.email,
      phoneNumber: user.phoneNumber,
      role: user.role,
      profile: user.profile,
    };

    return res
      .status(200)
      .cookie("token", token, {
        maxAge: 1 * 24 * 60 * 60 * 1000,
        httpOnly: true,
        sameSite: "strict",
        secure: process.env.NODE_ENV === "production",
      })
      .json({
        message: `Welcome back ${user.fullName}`,
        user: safeUser,
        success: true,
      });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(400).json({
      message: "Something went wrong",
      success: false,
    });
  }
};

export const logOut = async (req, res) => {
  try {
    return res
      .status(200)
      .cookie("token", "", {
        maxAge: 0,
        httpOnly: true,
        sameSite: "strict",
        secure: process.env.NODE_ENV === "production",
      })
      .json({
        message: "Log Out SuccessFully.",
        success: true,
      });
  } catch (error) {
    console.error("Logout error:", error);
    return res.status(400).json({
      message: "Something went wrong",
      success: false,
    });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const { fullName, email, phoneNumber, bio, skills } = req.body;
    const file = req.file;

    const user = await User.findById(req.id);

    if (!user) {
      return res.status(400).json({ message: "User not found", success: false });
    }

    if (!user.profile) {
      user.profile = {};
    }

    if (fullName) user.fullName = fullName;
    if (email) user.email = email;
    if (phoneNumber) user.phoneNumber = phoneNumber;
    if (bio) user.profile.bio = bio;
    
    if (skills) {
      const skillsArray = skills.split(",").map((s) => s.trim());
      user.profile.skills = skillsArray;
    }

   
    if (file) {
      const fileUri = getDataUri(file);
      
      const cloudResponse = await cloudinary.uploader.upload(fileUri.content, {
        resource_type: "auto",
      });

      user.profile.resume = cloudResponse.secure_url;
      user.profile.resumeOriginalName = file.originalname;
    }

    await user.save();

    const safeUser = {
      _id: user._id,
      fullName: user.fullName,
      email: user.email,
      phoneNumber: user.phoneNumber,
      role: user.role,
      profile: user.profile,
    };

    return res.status(200).json({
      message: "Profile updated successfully",
      user: safeUser,
      success: true,
    });
  } catch (error) {
    console.error("Update profile error:", error);
    return res.status(500).json({ message: "Something went wrong", success: false });
  }
};