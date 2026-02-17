const jobs = [
  { title: "Web Developer", company: "TCS", location: "Delhi", category: "IT", experience: "Fresher", description: "Build websites and web apps." },
  { title: "UI Designer", company: "Infosys", location: "Bangalore", category: "Design", experience: "Mid", description: "Design modern interfaces." },
  { title: "Marketing Executive", company: "Wipro", location: "Mumbai", category: "Marketing", experience: "Senior", description: "Promote products online." },
  { title: "Software Engineer", company: "Google", location: "Bangalore", category: "IT", experience: "Mid", description: "Develop scalable systems." },
  { title: "Software Developer", company: "SPCL Infotech", location: "Pune", category: "IT", experience: "Fresher", description: "Works on web and software development projects." }
];

const jobContainer = document.getElementById("jobContainer");

function displayJobs(list) {
  jobContainer.innerHTML = "";
  list.forEach(job => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${job.title}</h3>
      <p><b>${job.company}</b></p>
      <p>${job.location} | ${job.category}</p>
      <p>Experience: ${job.experience}</p>
      <button onclick="viewMore('${job.title}')">View More</button>
    `;
    jobContainer.appendChild(card);
  });
}

displayJobs(jobs);

function filterJobs() {
  const search = document.getElementById("searchInput").value.toLowerCase();
  const location = document.getElementById("locationFilter").value;
  const category = document.getElementById("categoryFilter").value;
  const experience = document.getElementById("experienceFilter").value;

  const filtered = jobs.filter(job =>
    job.title.toLowerCase().includes(search) &&
    (location === "" || job.location === location) &&
    (category === "" || job.category === category) &&
    (experience === "" || job.experience === experience)
  );

  displayJobs(filtered);
}

document.querySelectorAll("input, select").forEach(el => {
  el.addEventListener("input", filterJobs);
});

function resetFilters() {
  document.querySelectorAll("input, select").forEach(el => el.value = "");
  displayJobs(jobs);
}

function viewMore(title) {
  const job = jobs.find(j => j.title === title);
  document.getElementById("modalTitle").innerText = job.title;
  document.getElementById("modalCompany").innerText = job.company;
  document.getElementById("modalDesc").innerText = job.description;
  document.getElementById("jobModal").style.display = "block";
}

function closeModal() {
  document.getElementById("jobModal").style.display = "none";
}
