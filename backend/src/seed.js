import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import path from "path";
import { fileURLToPath } from "url";
import mongoose from "mongoose";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, "../.env") });

const userSchema = new mongoose.Schema(
  { name: String, email: { type: String, unique: true, lowercase: true }, password: String, role: String },
  { timestamps: true }
);
const jobSchema = new mongoose.Schema(
  { title: String, company: String, location: String, salary: Number, description: String, createdBy: mongoose.Schema.Types.ObjectId },
  { timestamps: true }
);

const User = mongoose.models.User || mongoose.model("User", userSchema);
const Job  = mongoose.models.Job  || mongoose.model("Job",  jobSchema);

const ADMIN_EMAIL    = "admin@jobportal.com";
const ADMIN_PASSWORD = "Admin@1234";

const sampleJobs = [
  { title: "Frontend Developer",      company: "TechCorp",     location: "New York, NY",  salary: 95000,  description: "Build modern React UIs and work closely with the design team to deliver excellent user experiences." },
  { title: "Backend Engineer",        company: "DataWave",     location: "Remote",         salary: 110000, description: "Design and maintain high-performance REST APIs using Node.js and MongoDB." },
  { title: "Full Stack Developer",    company: "StartupXYZ",   location: "San Francisco, CA", salary: 120000, description: "End-to-end product development on a MERN stack with a small, fast-moving team." },
  { title: "Software Engineer",       company: "GlobalSoft",   location: "Austin, TX",    salary: 105000, description: "Work on distributed systems and microservices deployed on AWS." },
  { title: "React Developer",         company: "UIFactory",    location: "Remote",         salary: 90000,  description: "Develop and maintain component libraries and design systems in React." },
  { title: "Node.js Developer",       company: "CloudCore",    location: "Seattle, WA",   salary: 100000, description: "Build scalable backend services in Node.js with PostgreSQL and MongoDB." },
  { title: "DevOps Engineer",         company: "InfraLabs",    location: "Chicago, IL",   salary: 115000, description: "Maintain CI/CD pipelines, manage Kubernetes clusters, and monitor infrastructure." },
  { title: "Mobile App Developer",    company: "AppMakers",    location: "Remote",         salary: 98000,  description: "Build cross-platform mobile apps with React Native for iOS and Android." },
  { title: "Data Engineer",           company: "BigDataCo",    location: "Boston, MA",    salary: 112000, description: "Design data pipelines using Apache Spark, Kafka, and Snowflake." },
  { title: "UI/UX Designer",          company: "PixelStudio",  location: "Los Angeles, CA", salary: 88000, description: "Create wireframes, prototypes, and polished designs in Figma." },
  { title: "QA Engineer",             company: "TestForce",    location: "Remote",         salary: 85000,  description: "Write automated tests using Cypress and Jest to ensure product quality." },
  { title: "Product Manager",         company: "LaunchPad",    location: "New York, NY",  salary: 130000, description: "Own the product roadmap, work with engineers and stakeholders, and ship features iteratively." }
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB");

  // Upsert admin user
  let admin = await User.findOne({ email: ADMIN_EMAIL });
  if (!admin) {
    const hashed = await bcrypt.hash(ADMIN_PASSWORD, 10);
    admin = await User.create({ name: "Admin", email: ADMIN_EMAIL, password: hashed, role: "admin" });
    console.log("Admin user created:", ADMIN_EMAIL);
  } else {
    console.log("Admin already exists:", ADMIN_EMAIL);
  }

  // Upsert recruiter for demo jobs
  let recruiter = await User.findOne({ email: "recruiter@jobportal.com" });
  if (!recruiter) {
    const hashed = await bcrypt.hash("Recruiter@1234", 10);
    recruiter = await User.create({ name: "Demo Recruiter", email: "recruiter@jobportal.com", password: hashed, role: "recruiter" });
    console.log("Demo recruiter created: recruiter@jobportal.com");
  }

  // Seed jobs only if collection is empty
  const existing = await Job.countDocuments();
  if (existing === 0) {
    const jobs = sampleJobs.map((j) => ({ ...j, createdBy: recruiter._id }));
    await Job.insertMany(jobs);
    console.log(`${jobs.length} sample jobs inserted`);
  } else {
    console.log(`Jobs already exist (${existing}), skipping job seed`);
  }

  await mongoose.disconnect();
  console.log("\nSeed complete!");
  console.log("─────────────────────────────────────");
  console.log("Admin login credentials:");
  console.log("  Email   :", ADMIN_EMAIL);
  console.log("  Password:", ADMIN_PASSWORD);
  console.log("─────────────────────────────────────");
  console.log("Demo recruiter credentials:");
  console.log("  Email   : recruiter@jobportal.com");
  console.log("  Password: Recruiter@1234");
  console.log("─────────────────────────────────────");
}

seed().catch((err) => { console.error(err); process.exit(1); });
