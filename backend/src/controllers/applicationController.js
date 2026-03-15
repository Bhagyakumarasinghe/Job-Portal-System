import path from "path";
import Application from "../models/Application.js";
import Job from "../models/Job.js";

export const applyToJob = async (req, res) => {
  try {
    const { jobId } = req.body;

    if (!jobId) {
      return res.status(400).json({ message: "jobId is required" });
    }

    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    if (!req.file) {
      return res.status(400).json({ message: "Resume PDF is required" });
    }

    const exists = await Application.findOne({ jobId, userId: req.user._id });
    if (exists) {
      return res.status(409).json({ message: "You already applied to this job" });
    }

    const resumePath = path.join("uploads", "resumes", req.file.filename).replace(/\\/g, "/");

    const application = await Application.create({
      jobId,
      userId: req.user._id,
      resume: resumePath
    });

    return res.status(201).json({ message: "Application submitted", application });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ userId: req.user._id })
      .populate("jobId", "title company location salary")
      .sort({ createdAt: -1 });

    return res.status(200).json({ applications });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ["submitted", "reviewed", "shortlisted", "rejected", "hired"];

    if (!allowed.includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    const application = await Application.findById(req.params.id).populate("jobId");

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    const canUpdate =
      application.jobId.createdBy.toString() === req.user._id.toString() || req.user.role === "admin";

    if (!canUpdate) {
      return res.status(403).json({ message: "Access denied" });
    }

    application.status = status;
    await application.save();

    return res.status(200).json({ message: "Application status updated", application });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
