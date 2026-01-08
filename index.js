require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const Job = require('../../models/Job');



const Application = require('./models/Application'); // Add this at the top with other requires

// API: Submit a job application
app.post('/api/applications', async (req, res) => {
    try {
        const newApplication = new Application(req.body);
        await newApplication.save();
        res.status(201).json({ message: 'Application submitted successfully!', data: newApplication });
    } catch (err) {
        res.status(400).json({ error: 'Error submitting application' });
    }
});

// API: View applications for a specific job
app.get('/api/applications/:jobId', async (req, res) => {
    try {
        const apps = await Application.find({ jobId: req.params.jobId });
        res.json(apps);
    } catch (err) {
        res.status(500).json({ error: 'Server Error' });
    }
});
const app = express();
app.use(express.json());

// 1. Database Connection (Using your local MongoDB)
mongoose.connect('mongodb://127.0.0.1:27017/CodeAlpha_JobBoard')
    .then(() => console.log('✅ Job Board DB Connected...'))
    .catch(err => console.log('❌ Connection Error:', err));

// 2. API: Post a new job
app.post('/api/jobs', async (req, res) => {
    try {
        const newJob = new Job(req.body);
        await newJob.save();
        res.status(201).json(newJob);
    } catch (err) {
        res.status(400).json({ error: 'Error posting job' });
    }
});

// 3. API: Get all jobs (with Search Filter)
app.get('/api/jobs', async (req, res) => {
    try {
        const { title } = req.query;
        let query = {};
        
        // Logic for job search filter
        if (title) {
            query.title = { $regex: title, $options: 'i' }; // Case-insensitive search
        }

        const jobs = await Job.find(query);
        res.json(jobs);
    } catch (err) {
        res.status(500).json({ error: 'Server Error' });
    }
});

const PORT = 5000; // Using 5000 so it doesn't clash with Task 1
app.listen(PORT, () => console.log(`🚀 Job Board running on http://localhost:${PORT}`));