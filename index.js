const { initialiseDB } = require("./db/db.connect");
const express = require("express");
const cors = require("cors");
const Job = require("./models/job.model");

const app = express();

const corsOptions = {
  origin: "*",
  credentials: true,
  optionSuccessStatus: 200,
};

app.use(cors(corsOptions));

app.use(express.json());

initialiseDB();

app.get("/", (req, res) => {
  res.send("Job Posting Backend");
});

// Function to create a new job.

async function createJob(newJob) {
  try {
    const job = new Job(newJob);
    const savedJob = await job.save();
    return savedJob;
  } catch (err) {
    console.log(err);
    throw err;
  }
}

// API route to post a new job in db.

app.post("/jobs", async (req, res) => {
  try {
    const job = await createJob(req.body);
    if (job) {
      res.status(201).json({ message: "Job posted successfully.", job });
    }
  } catch (err) {
    res.status(500).json({ message: "Failed to create job." });
  }
});

// Function to get all the jobs

async function getAllJobs() {
  try {
    const allJobs = await Job.find();
    return allJobs;
  } catch (err) {
    console.log(err);
    throw err;
  }
}

// API route to retrive all the jobs from db.

app.get("/jobs",async(req,res)=>{
    try{
        const jobs = await getAllJobs();
        if(jobs.length!=0){
            res.status(200).json(jobs);
        }else{
            res.status(404).json({message:"No jobs found"})
        }
    }catch(err){
        res.status(500).json({message:"Failed to fetch jobs"})
    }
})

// Function to get details for a particular job 

async function getJobDetails(id) {
    try{
        const jobDetails = await Job.findById(id);
        return jobDetails;
    }catch(err){
        console.log(err);
        throw err;
    }
}

// API route to get details of a job by id.

app.get("/jobs/:id",async(req,res)=>{
    try{
        const jobDetails = await getJobDetails(req.params.id);
        if(jobDetails){
            res.status(200).json(jobDetails)
        }else{
            res.status(404).json({message:"No job found."})
        }
    }catch(err){
        res.status(500).json({message:"Failed to fetch job details"})
    }
})

// Function to delete a job.

async function deleteJob(id) {
    try{
        const job = await Job.findByIdAndDelete(id);
        return job;
    }catch(err){
        console.log(err);
        throw err;
    }
}

// API route to delete a job 

app.delete("/jobs/:id",async(req,res)=>{
    try{
        const deletedJob = await deleteJob(req.params.id);
        if(deletedJob){
            res.status(200).json({message:"Job deleted successfully",deletedJob})
        }else{
            res.status(404).json({message:"No job found"})
        }
    }catch(err){
        res.status(500).json({message:"Failed to delete job."})
    }
})

const PORT = 3000;

app.listen(PORT, () => console.log("Server is running on", PORT));
