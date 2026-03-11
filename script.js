function showSection(sectionId){

const sections=document.querySelectorAll(".section");

sections.forEach(section=>{
section.classList.remove("active");
});

document.getElementById(sectionId).classList.add("active");

}


function saveProfile(){

document.getElementById("showName").textContent=
document.getElementById("name").value;

document.getElementById("showRole").textContent=
document.getElementById("role").value;

document.getElementById("showExp").textContent=
document.getElementById("experience").value;

document.getElementById("showEmail").textContent=
document.getElementById("email").value;

}


function addSkill(){

const skillInput=document.getElementById("skillInput");
const skillValue=skillInput.value;

if(skillValue==="") return;

const newSkill=document.createElement("div");

newSkill.className="card";

newSkill.textContent=skillValue;

document.getElementById("skillsContainer").appendChild(newSkill);

skillInput.value="";

}


function addProject(){

const title=document.getElementById("projectTitle").value;
const desc=document.getElementById("projectDesc").value;

if(title===""||desc==="") return;

const project=document.createElement("div");

project.className="project-card";

project.innerHTML=`
<h3>${title}</h3>
<p>${desc}</p>
`;

document.getElementById("projectsContainer").appendChild(project);

document.getElementById("projectTitle").value="";
document.getElementById("projectDesc").value="";

}