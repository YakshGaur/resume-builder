// Save form data and navigate to selected template
function saveFormData(template) {
  const formData = {
    name: document.getElementById("name").value,
    title: document.getElementById("title").value,
    phone: document.getElementById("phone").value,
    email: document.getElementById("email").value,
    address: document.getElementById("address").value,
    about: document.getElementById("about").value,
    eduDegree1: document.getElementById("eduDegree1").value,
    eduSchool1: document.getElementById("eduSchool1").value,
    eduDesc1: document.getElementById("eduDesc1").value,
    eduDegree2: document.getElementById("eduDegree2").value,
    eduSchool2: document.getElementById("eduSchool2").value,
    eduDesc2: document.getElementById("eduDesc2").value,
    jobTitle1: document.getElementById("jobTitle1").value,
    company1: document.getElementById("company1").value,
    jobDesc1: document.getElementById("jobDesc1").value,
    jobTitle2: document.getElementById("jobTitle2").value,
    company2: document.getElementById("company2").value,
    jobDesc2: document.getElementById("jobDesc2").value,
    skills: document.getElementById("skills").value.split(","), // comma separated
    hobbies: document.getElementById("hobbies").value.split(",") // comma separated
  };

  // Save in localStorage
  localStorage.setItem("resumeData", JSON.stringify(formData));

  // Redirect to chosen template
  if (template === "template1") {
    window.location.href = "templates/template1.html";
  } else {
    window.location.href = "templates/template2.html";
  }
}

// Fill template with data
function loadResumeData() {
  const resumeData = JSON.parse(localStorage.getItem("resumeData"));
  if (!resumeData) return;

  // Header
  if (document.getElementById("rName")) document.getElementById("rName").textContent = resumeData.name;
  if (document.getElementById("rTitle")) document.getElementById("rTitle").textContent = resumeData.title;
  if (document.getElementById("rPhone")) document.getElementById("rPhone").textContent = resumeData.phone;
  if (document.getElementById("rEmail")) document.getElementById("rEmail").textContent = resumeData.email;
  if (document.getElementById("rAddress")) document.getElementById("rAddress").textContent = resumeData.address;

  // About
  if (document.getElementById("rAbout")) document.getElementById("rAbout").textContent = resumeData.about;

  // Education
  if (document.getElementById("rEduDegree1")) document.getElementById("rEduDegree1").textContent = resumeData.eduDegree1;
  if (document.getElementById("rEduSchool1")) document.getElementById("rEduSchool1").textContent = resumeData.eduSchool1;
  if (document.getElementById("rEduDesc1")) document.getElementById("rEduDesc1").textContent = resumeData.eduDesc1;

  if (document.getElementById("rEduDegree2")) document.getElementById("rEduDegree2").textContent = resumeData.eduDegree2;
  if (document.getElementById("rEduSchool2")) document.getElementById("rEduSchool2").textContent = resumeData.eduSchool2;
  if (document.getElementById("rEduDesc2")) document.getElementById("rEduDesc2").textContent = resumeData.eduDesc2;

  // Experience
  if (document.getElementById("rJobTitle1")) document.getElementById("rJobTitle1").textContent = resumeData.jobTitle1;
  if (document.getElementById("rCompany1")) document.getElementById("rCompany1").textContent = resumeData.company1;
  if (document.getElementById("rJobDesc1")) document.getElementById("rJobDesc1").textContent = resumeData.jobDesc1;

  if (document.getElementById("rJobTitle2")) document.getElementById("rJobTitle2").textContent = resumeData.jobTitle2;
  if (document.getElementById("rCompany2")) document.getElementById("rCompany2").textContent = resumeData.company2;
  if (document.getElementById("rJobDesc2")) document.getElementById("rJobDesc2").textContent = resumeData.jobDesc2;

  // Skills
  if (document.getElementById("rSkills")) {
    const skillsList = document.getElementById("rSkills");
    skillsList.innerHTML = "";
    resumeData.skills.forEach(skill => {
      if (skill.trim()) {
        const li = document.createElement("li");
        li.textContent = skill.trim();
        skillsList.appendChild(li);
      }
    });
  }

  // Hobbies
  if (document.getElementById("rHobbies")) {
    const hobbiesList = document.getElementById("rHobbies");
    hobbiesList.innerHTML = "";
    resumeData.hobbies.forEach(hobby => {
      if (hobby.trim()) {
        const li = document.createElement("li");
        li.textContent = hobby.trim();
        hobbiesList.appendChild(li);
      }
    });
  }
}

// Download Resume as PDF
function downloadResume() {
  const resumeElement = document.querySelector(".resume");
  if (!resumeElement) return;

  // Hide download button before generating PDF
  const downloadBtn = document.querySelector(".download-btn");
  if (downloadBtn) downloadBtn.style.display = "none";

  const opt = {
    margin: 0.3,
    filename: "My_Resume.pdf",
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" }
  };

  html2pdf()
    .set(opt)
    .from(resumeElement)
    .save()
    .then(() => {
      // Show button back after download
      if (downloadBtn) downloadBtn.style.display = "block";
    });
}

// Load data automatically if on template page
window.addEventListener("DOMContentLoaded", () => {
  if (document.querySelector(".resume")) {
    loadResumeData();
  }

  // Attach download functionality if button exists
  const downloadBtn = document.querySelector(".download-btn");
  if (downloadBtn) {
    downloadBtn.addEventListener("click", downloadResume);
  }
});
