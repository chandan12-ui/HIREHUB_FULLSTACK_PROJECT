import { Job } from "../models/jobModel.js";

export const postJob = async (req, res) => {
  try {
    const {
      title, description, requirements, salary, location,
      jobType, experienceLevel, position, companyId,
    } = req.body;

    if (
      !title || !description || !requirements || !salary ||
      !location || !jobType || !experienceLevel || !position || !companyId
    ) {
      return res.status(400).json({ message: "Something is Missing", success: false });
    }

    const newJob = await Job.create({
      title,
      description,
      requirements: requirements.split(","),
      salary: Number(salary),
      location,
      jobType,
      experienceLevel,
      position,
      company: companyId,
      createdBy: req.id,
    });

    return res.status(201).json({
      message: "Job posted successfully",
      job: newJob,
      success: true,
    });
  } catch (error) {
    console.error("postJob error:", error);
    return res.status(500).json({ message: "Something went wrong", success: false });
  }
};

export const getAlljobs = async (req, res) => {
  try {
    const keyword = req.query.keyword || "";
    const query = {
      $or: [
        { title: { $regex: keyword, $options: "i" } },
        { description: { $regex: keyword, $options: "i" } },
      ],
    };
    const jobs = await Job.find(query)
      .populate({ path: "company" })
      .populate({ path: "createdBy" })
      .sort({ createdAt: -1 });

    return res.status(200).json({ jobs, success: true });
  } catch (error) {
    console.error("getAllJobs error:", error);
    return res.status(500).json({ message: "Something went wrong", success: false });
  }
};

export const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate({ path: "company" })
      .populate({ path: "createdBy" })
      .populate({
        path: "application",
        populate: { path: "applicant" },
      });

    if (!job) {
      return res.status(404).json({ message: "Job Not Found", success: false });
    }
    return res.status(200).json({ job, success: true });
  } catch (error) {
    console.error("getJobById error:", error);
    return res.status(500).json({ message: "Something went wrong", success: false });
  }
};

export const allJobsOfRecuit = async (req, res) => {
  try {
    const userId = req.id;
    const jobs = await Job.find({ createdBy: userId })
      .populate({ path: "company" })
      .populate({ path: "createdBy" })
      .sort({ createdAt: -1 });

    return res.status(200).json({ jobs, success: true });
  } catch (error) {
    console.error("allJobsOfRecruit error:", error);
    return res.status(500).json({ message: "Something went wrong", success: false });
  }
};