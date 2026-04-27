const jobList = document.getElementById("job-list");
const searchInput = document.getElementById("search");

function displayJobs(filteredJobs) {
  jobList.innerHTML = "";

  filteredJobs.forEach(job => {
    const div = document.createElement("div");
    div.innerHTML = `
      <h3>${job.title}</h3>
      <p>${job.company} - ${job.location}</p>
      <small>${job.category}</small>
      <hr/>
    `;
    jobList.appendChild(div);
  });
}

displayJobs(jobs);

searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();

  const filtered = jobs.filter(job =>
    job.title.toLowerCase().includes(value) ||
    job.company.toLowerCase().includes(value)
  );

  displayJobs(filtered);
});