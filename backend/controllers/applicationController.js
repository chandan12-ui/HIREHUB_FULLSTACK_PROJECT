import { Job } from "../models/jobModel.js";
import { Application } from "../models/applicationModel.js";

export const applyJob = async (req, res) => {
  try {
    const jobId = req.params.id;
    const userId = req.id;

    //If the user is Already apply for this job
    const checkJob = await Application.findOne({
      job: jobId,
      applicant: userId,
    });
    if (checkJob) {
      return res.status(400).json({
        message: "You have already applied for this job",
        success: false,
      });
    }
    //find the job
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(400).json({
        message: "Job Not found",
        success: false,
      });
    }

    const newApplication = await Application.create({
      job: jobId,
      applicant: userId,
    });

    job.application.push(newApplication._id);
    await job.save();

    return res.status(201).json({
      message: "Job Applied Successfully ",
      success: true,
    });
  } catch (error) {
    console.error("applyJob error:", error);
    return res.status(500).json({
      message: "Something went wrong",
      success: false,
    });
  }
};

export const getAllJob = async (req, res) => {
  try {
    const userId = req.id;
    const allJob = await Application.find({ applicant: userId })
      .sort({ createdAt: -1 })
      .populate({
        path: "job",
        options: { sort: { createdAt: -1 } },
        populate: { path: "company" },
      });
    if (allJob.length == 0) {
      return res.status(404).json({
        message: "No applications yet",
        success: false,
      });
    }
    return res.status(200).json({
      allJob,
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};

//user check how may aplicant apply

export const applicant = async (req, res) => {
  try {
    const jobId = req.params.id;
    const job = await Job.findById(jobId)
      .sort({ createdAt: -1 })
      .populate({
        path: "application",
        options: { sort: { createdAt: -1 } },
        populate: { path: "applicant", select: "-password" },
      });
    if (!job) {
      return res.status(404).json({
        message: "Job Not found",
        success: false,
      });
    }
    return res.status(200).json({
      job,
      success: true,
    });
  } catch (error) {
    console.error("getApplicants error:", error);
    return res.status(500).json({
      message: "Something went wrong",
      success: false,
    });
  }
};

export const updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const applicationId = req.params.id;

    if (!status) {
      return res.status(400).json({
        message: "Status is required",
        success: false,
      });
    }

    const application = await Application.findByIdAndUpdate(
      applicationId,
      { status: status.toLowerCase() },
      { new: true, runValidators: true }
    );

    if (!application) {
      return res.status(404).json({
        message: "Application not found",
        success: false,
      });
    }

    return res.status(200).json({
      message: "Status updated successfully",
      application,
      success: true,
    });
  } catch (error) {
    console.error("updateStatus error:", error);
    return res.status(500).json({
      message: "Something went wrong",
      success: false,
    });
  }
};
