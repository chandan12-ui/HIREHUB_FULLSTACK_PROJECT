import { Company } from "../models/companyModel.js";
import getDataUri from "../utils/datauri.js";
import cloudinary from "../utils/cloudinary.js";

// Register Company
export const registerCompany = async (req, res) => {
  try {
    const { companyName } = req.body;
    if (!companyName) {
      return res.status(400).json({
        message: "Company Name Is Required",
        success: false,
      });
    }

    const company = await Company.findOne({ companyName });
    if (company) {
      return res.status(400).json({
        message: "You Can't Register Same Company",
        success: false,
      });
    }

    const newCompany = await Company.create({
      companyName,
      userId: req.id,
    });

    return res.status(201).json({
      message: "Company Registered Successfully",
      company: newCompany,
      success: true,
    });
  } catch (error) {
    console.error("Register company error:", error);
    return res.status(500).json({
      message: "Something went wrong",
      success: false,
    });
  }
};

// Get All Companies by User
export const getAllCompany = async (req, res) => {
  try {
    const userId = req.id;
    const companies = await Company.find({ userId });

    // ✅ Return 200 with empty array even if none found
    return res.status(200).json({
      companies,
      success: true,
    });
  } catch (error) {
    console.error("getAllCompany error:", error);
    return res.status(500).json({
      message: "Something went wrong",
      success: false,
    });
  }
};

// Get Company by ID
export const getCompany = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);
    if (!company) {
      return res.status(404).json({
        message: "Company Not Found",
        success: false,
      });
    }
    return res.status(200).json({ company, success: true });
  } catch (error) {
    console.error("getCompany error:", error);
    return res.status(500).json({
      message: "Something went wrong",
      success: false,
    });
  }
};

// Update Company
export const updateCompany = async (req, res) => {
  try {
    const { companyName, description, website, location } = req.body;
    const file = req.file;

    const updateData = { companyName, description, website, location };

    if (file) {
      const fileUri = getDataUri(file);
      const cloudResponse = await cloudinary.uploader.upload(fileUri.content, {
        resource_type: "auto",
      });
      updateData.logo = cloudResponse.secure_url;
    }

    const company = await Company.findByIdAndUpdate(req.params.id, updateData, {
      returnDocument: "after",
      runValidators: true,
    });

    if (!company) {
      return res.status(404).json({
        message: "Company Not Found",
        success: false,
      });
    }

    return res.status(200).json({
      message: "Company updated successfully",
      company,
      success: true,
    });
  } catch (error) {
    console.error("updateCompany error:", error);
    return res.status(500).json({
      message: "Something went wrong",
      success: false,
    });
  }
};