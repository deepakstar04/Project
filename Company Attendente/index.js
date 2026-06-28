const express = require('express');
const mongoose = require('mongoose');
const puppeteer = require('puppeteer');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors()); // Allow frontend to communicate
app.use(bodyParser.json());

// --- 1. DATABASE SETUP (MongoDB) ---
// Replace with your local or Atlas connection string
mongoose.connect('mongodb://127.0.0.1:27017/attended_bot', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("❌ DB Error:", err));

// Job Schema
const JobSchema = new mongoose.Schema({
    jobId: String,
    status: { type: String, default: 'running' }, // running, paused_awaiting_input, completed, failed
    log: [String],
    requiredInput: String, // e.g., "CAPTCHA Value"
    resultData: Object
});
const Job = mongoose.model('Job', JobSchema);

// --- 2. GLOBAL STATE FOR PAUSING ---
// This object acts as a bridge. It stores the 'resolve' functions of paused Promises.
// Key = JobID, Value = function to resume that job
const jobResolvers = {}; 

// --- 3. API ROUTES ---

// START: Triggers the automation
app.post('/api/start-automation', async (req, res) => {
    const { url } = req.body;
    const jobId = new mongoose.Types.ObjectId().toString();

    // Create Job in DB
    const newJob = new Job({ jobId, log: [`Starting automation on ${url}...`] });
    await newJob.save();

    // Start Puppeteer in the BACKGROUND (don't await it here, or the request hangs)
    runAutomationTask(newJob.jobId, url);

    res.json({ success: true, jobId });
});

// STATUS: Frontend polls this
app.get('/api/status/:id', async (req, res) => {
    const job = await Job.findOne({ jobId: req.params.id });
    if (!job) return res.status(404).json({ error: 'Job not found' });
    res.json(job);
});

// USER INPUT: The "Attended" Trigger
app.post('/api/user-input/:id', async (req, res) => {
    const { id } = req.params;
    const { input } = req.body;

    // Check if this job is actually waiting for us
    if (jobResolvers[id]) {
        // CALL THE RESOLVER! This effectively "un-pauses" the Puppeteer function
        jobResolvers[id](input); 
        
        // Clean up memory
        delete jobResolvers[id]; 
        
        res.json({ success: true, message: 'Input received, resuming bot...' });
    } else {
        res.status(400).json({ error: 'Job is not waiting for input' });
    }
});

// --- 4. THE AUTOMATION LOGIC (Puppeteer) ---

async function runAutomationTask(jobId, targetUrl) {
    let browser = null;
    try {
        // Update helper
        const log = async (msg) => {
            await Job.updateOne({ jobId }, { $push: { log: msg } });
            console.log(`[Job ${jobId}] ${msg}`);
        };

        // Launch Browser (headless: false so you can SEE it working initially)
        browser = await puppeteer.launch({ headless: false }); 
        const page = await browser.newPage();

        await log(`Navigating to ${targetUrl}...`);
        await page.goto(targetUrl);

        // --- SIMULATED ATTENDED STEP ---
        // Let's pretend we hit a CAPTCHA or Login screen.
        // In a real app, you would check for a specific element here.
        
        // 1. Update DB to tell Frontend: "I need help!"
        await Job.updateOne({ jobId }, { 
            status: 'paused_awaiting_input', 
            requiredInput: 'Search Query (Simulated Input)' 
        });
        await log('PAUSED: Waiting for user input...');

        // 2. THE MAGIC PAUSE: Create a Promise that waits forever until resolved externally
        const userInput = await new Promise((resolve) => {
            // Store the 'resolve' function in our global object
            jobResolvers[jobId] = resolve;
        });

        // 3. RESUME: Once the Promise resolves (via the API route), code continues here
        await Job.updateOne({ jobId }, { status: 'running' });
        await log(`Resumed! User provided: "${userInput}"`);

        // Use the input in the browser
        // Example: Typing the user input into Google search bar (adjust selector for your target site)
        // For generic testing, we'll just log it clearly in the browser console
        await page.evaluate((text) => console.log(`Bot received: ${text}`), userInput);

        // Simulate finishing work
        await new Promise(r => setTimeout(r, 2000)); 
        
        await log('Job completed successfully.');
        await Job.updateOne({ jobId }, { status: 'completed' });

    } catch (error) {
        console.error(error);
        await Job.updateOne({ jobId }, { 
            status: 'failed', 
            $push: { log: `Error: ${error.message}` } 
        });
    } finally {
        if (browser) await browser.close();
    }
}

// Start Server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});