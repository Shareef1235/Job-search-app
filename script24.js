const jobs = [
    { title: "Frontend Developer", company: "TechCorp", location: "Hyderabad, IN", type: "Full-time" },
    { title: "Backend Engineer", company: "InnovateAI", location: "Bangalore, IN", type: "Remote" },
    { title: "Full Stack Developer", company: "WebSolutions", location: "Hyderabad, IN", type: "Hybrid" },
    { title: "UI/UX Designer", company: "DesignHub", location: "Mumbai, IN", type: "Full-time" },
    { title: "Machine Learning Engineer", company: "AI Labs", location: "Remote", type: "Contract" },
    { title: "DevOps Engineer", company: "CloudTech", location: "Hyderabad, IN", type: "Full-time" },
    { title: "React Developer", company: "FrontendPro", location: "Pune, IN", type: "Remote" },
    { title: "Data Scientist", company: "Analytics Inc", location: "Delhi, IN", type: "Full-time" }
];

function renderJobs(jobList = jobs) {
    const grid = document.getElementById('jobsGrid');
    if (jobList.length === 0) {
        grid.innerHTML = '<div class="no-jobs">No jobs match your search. Try adjusting filters!</div>';
        return;
    }
    grid.innerHTML = jobList.map(job => `
        <div class="job-card">
            <div class="job-title">${job.title}</div>
            <div class="job-company">${job.company}</div>
            <div class="job-details">📍 ${job.location}</div>
            <span class="job-type">${job.type}</span>
            <button class="apply-btn" onclick="alert('Applying to ${job.title} at ${job.company}! 🚀')">Apply Now</button>
        </div>
    `).join('');
}

function filterJobs() {
    const title = document.getElementById('searchTitle').value.toLowerCase();
    const company = document.getElementById('searchCompany').value.toLowerCase();
    const location = document.getElementById('searchLocation').value.toLowerCase();
    const type = document.getElementById('searchType').value.toLowerCase();

    const filtered = jobs.filter(job => 
        job.title.toLowerCase().includes(title) &&
        job.company.toLowerCase().includes(company) &&
        job.location.toLowerCase().includes(location) &&
        job.type.toLowerCase().includes(type)
    );
    renderJobs(filtered);
}

function clearFilters() {
    document.getElementById('searchTitle').value = '';
    document.getElementById('searchCompany').value = '';
    document.getElementById('searchLocation').value = '';
    document.getElementById('searchType').value = '';
    renderJobs();
}

// Real-time search as you type
['searchTitle', 'searchCompany', 'searchLocation', 'searchType'].forEach(id => {
    document.getElementById(id).addEventListener('input', filterJobs);
});

// Initial load
document.addEventListener('DOMContentLoaded', renderJobs);
