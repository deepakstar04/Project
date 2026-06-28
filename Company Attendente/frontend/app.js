let currentJobId = null;
let pollInterval = null;

// 1. START THE JOB
async function startJob() {
    const url = document.getElementById('target-url').value;
    
    // UI Updates
    document.getElementById('setup-panel').classList.add('hidden');
    document.getElementById('status-panel').classList.remove('hidden');
    addLog("System: Requesting new job...");

    try {
        const response = await fetch('/api/start-automation', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ url: url })
        });
        const data = await response.json();
        
        currentJobId = data.jobId;
        addLog(`System: Job Started! ID: ${currentJobId}`);
        
        // Start Polling
        pollInterval = setInterval(checkStatus, 2000); // Check every 2 seconds
        
    } catch (err) {
        addLog("Error starting job: " + err.message);
    }
}

// 2. POLL STATUS (The "Heartbeat")
async function checkStatus() {
    if (!currentJobId) return;

    try {
        const response = await fetch(`/api/status/${currentJobId}`);
        const job = await response.json();

        // Update UI Text
        document.getElementById('current-status').innerText = job.status;
        updateLogs(job.log);

        // LOGIC: Handle specific states
        if (job.status === 'paused_awaiting_input') {
            // SHOW Intervention Panel
            document.getElementById('intervention-panel').classList.remove('hidden');
            document.getElementById('intervention-prompt').innerText = `Bot needs: ${job.requiredInput}`;
        } else {
            // HIDE Intervention Panel (if it was open)
            document.getElementById('intervention-panel').classList.add('hidden');
        }

        // STOP Polling if done
        if (job.status === 'completed' || job.status === 'failed') {
            clearInterval(pollInterval);
            addLog(`System: Job finished with status: ${job.status}`);
        }

    } catch (err) {
        console.error("Polling error", err);
    }
}

// 3. SEND USER INTERVENTION
async function sendUserInput() {
    const inputValue = document.getElementById('user-input-value').value;
    
    if(!inputValue) return alert("Please enter a value!");

    addLog(`User: Sending input "${inputValue}"...`);

    try {
        await fetch(`/api/user-input/${currentJobId}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ input: inputValue })
        });

        // Clear input field and hide panel temporarily (polling will unhide if still needed)
        document.getElementById('user-input-value').value = '';
        document.getElementById('intervention-panel').classList.add('hidden');
        
    } catch (err) {
        addLog("Error sending input: " + err.message);
    }
}

// Utility: Append logs to the box
function updateLogs(serverLogs) {
    const logContainer = document.getElementById('logs-container');
    // Simple way: clear and redraw (for production, append only new logs is better)
    logContainer.innerHTML = serverLogs.map(line => `<div>> ${line}</div>`).join('');
    logContainer.scrollTop = logContainer.scrollHeight; // Auto-scroll to bottom
}

function addLog(msg) {
    const logContainer = document.getElementById('logs-container');
    logContainer.innerHTML += `<div>> ${msg}</div>`;
}