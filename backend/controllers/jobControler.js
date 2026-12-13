import { Job } from "../models/jobModel.js";

//Recuiter post job

export const postJob = async (req, res) => {
  try {
    const {
      title,
      description,
      requirements,
      salary,
      location,
      jobType,
      experienceLevel,
      position,
      companyId,
    } = req.body;

    if (
      !title ||
      !description ||
      !requirements ||
      !salary ||
      !location ||
      !jobType ||
      !experienceLevel ||
      !position ||
      !companyId
    ) {
      return res.status(400).json({
        message: "Something is Missing",
        success: false,
      });
    }
    let userId = req.id;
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
      createdBy: userId,
    });

    return res.status(201).json({
      message: "Job posted successfully",
      job: newJob,
      success: true,
    });
  } catch (error) {
    console.error("postJob error:", error);
    return res.status(500).json({
      message: "Something went wrong",
      success: false,
    });
  }
};

//student search job
export const getAlljobs = async (req, res) => {
  try {
    const keyword = req.query.keyword || "";
    const query = {
      $or: [
        { title: { $regex: keyword, $options: "i" } },
        { description: { $regex: keyword, $options: "i" } },
      ],
    };
    const jobs = await Job.find(query).populate({
        path:"company"
    }).populate({
        path:"createdBy"
    }).sort({createdAt:-1});
    if (jobs.length == 0) {
      return res.status(400).json({
        message: "Jobs Not Found",
        success: false,
      });
    }
    return res.status(200).json({
      jobs,
      success: true,
    });
  } catch (error) {
    console.error("getAllJobs error:", error);
    return res.status(500).json({
      message: "Something went wrong",
      success: false,
    });
  }
};

export const getJobById = async (req, res) => {
  try {
    const jobId = req.params.id;
    const job = await Job.findById(jobId)
      .populate({ path: "company" })
      .populate({ path: "createdBy" })
      .populate({ 
          path: "application", 
          populate: { path: "applicant" }
      });

    if (!job) {
      return res.status(400).json({ message: "Jobs Not Found", success: false });
    }
    return res.status(200).json({ job, success: true });
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong", success: false });
  }
};
//recuiter all jobs
export const allJobsOfRecuit = async (req, res) => {
  try {
    const userId = req.id;
    // ✅ Added populate to bring in Company details
    const jobs = await Job.find({ createdBy: userId })
      .populate({ path: "company" }) 
      .populate({ path: "createdBy" })
      .sort({ createdAt: -1 });

    if (jobs.length === 0) {
      return res.status(404).json({
        message: "Jobs Not Found",
        success: false,
      });
    }
    return res.status(200).json({
      jobs,
      success: true,
    });
  } catch (error) {
    console.error("allJobsOfRecruit error:", error);
    return res.status(500).json({
      message: "Something went wrong",
      success: false,
    });
  }
};