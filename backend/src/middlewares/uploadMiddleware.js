import fs from "fs";
import multer from "multer";
import path from "path";

const resumeDir = path.resolve("uploads/resumes");

if (!fs.existsSync(resumeDir)) {
  fs.mkdirSync(resumeDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, resumeDir);
  },
  filename: (req, file, cb) => {
    const safeName = file.originalname.replace(/\s+/g, "-").toLowerCase();
    cb(null, `${Date.now()}-${safeName}`);
  }
});

const fileFilter = (req, file, cb) => {
  const allowed = ["application/pdf"];
  if (!allowed.includes(file.mimetype)) {
    cb(new Error("Only PDF resumes are allowed"));
  } else {
    cb(null, true);
  }
};

const uploadResume = multer({
  storage,
  fileFilter,
  limits: { fileSize: 2 * 1024 * 1024 }
});

export default uploadResume;
