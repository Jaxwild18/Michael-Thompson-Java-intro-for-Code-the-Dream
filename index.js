// ==========================================
// Footer & Copyright Section
// ==========================================
const body = document.querySelector("body");
const newFooter = document.createElement("footer");
body.appendChild(newFooter);
const today = new Date();
const thisYear = today.getFullYear();
const footer = document.querySelector("footer");
const copyright = document.createElement("p");
copyright.innerHTML = `© ${thisYear} Michael Thompson`;
footer.appendChild(copyright);
// ==========================================
// Skills Section
// ==========================================
const skills = [
    "JavaScript",
    "HTML",
    "CSS",
    "GitHub",
    "Git",
    "Command Prompt",
    "Computer Hardware",
    "Troubleshooting",
    "Linux"
];
const skillsSection = document.querySelector("#skills");
const skillsList = skillsSection.querySelector("ul");
for (let i = 0; i < skills.length; i++) {
    const skill = document.createElement("li");
    skill.innerText = skills[i];
    skillsList.appendChild(skill);
}
// ==========================================
// Leave a Message Form & Messages List
// ==========================================
const messageSection = document.querySelector("#messages");
const messageList = messageSection.querySelector("ul");
// Hide the messages section initially when there are no messages
if (messageList.children.length === 0) {
    messageSection.hidden = true;
}
// Create list item with clickable email link and message text
const messageForm = document.querySelector('[name="leave_message"]');
messageForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const usersName = event.target.usersName.value;
    const usersEmail = event.target.usersEmail.value;
    const usersMessage = event.target.usersMessage.value;
    console.log(usersName);
    console.log(usersEmail);
    console.log(usersMessage);
    const newMessage = document.createElement("li");
    newMessage.innerHTML = `<a href="mailto:${usersEmail}">${usersName}</a>: <span>${usersMessage}</span>`;
    // Create Edit button to update message text
    const editButton = document.createElement("button");
    editButton.innerText = "Edit";
    editButton.setAttribute("type", "button");
    editButton.addEventListener("click", function() {
        const messageSpan = newMessage.querySelector("span");
        const updatedMessage = prompt("Edit your message:", messageSpan.innerText);
        if (updatedMessage !== null && updatedMessage.trim() !== "") {
            messageSpan.innerText = updatedMessage;
        }
    });
    // Create Remove button to delete the message entry
    const removeButton = document.createElement("button");
    removeButton.innerText = "Remove";
    removeButton.setAttribute("type", "button");
    removeButton.addEventListener("click", function(event) {
        const entry = event.target.parentNode;
        entry.remove();
        if (messageList.children.length === 0) {
            messageSection.hidden = true;
        }
    });
    newMessage.appendChild(editButton);
    newMessage.appendChild(removeButton);
    messageList.appendChild(newMessage);
    // Show the messages section and reset the form
    messageSection.hidden = false;
    messageForm.reset();
});
// ==========================================
// GitHub Projects API Fetch
// ==========================================
fetch("https://api.github.com/users/Jaxwild18/repos")
    .then(function(response) {if (!response.ok) throw new Error(response.statusText);
        return response.json();
    })
    .then(function(repositories) {
        console.log(repositories);
         const projectSection = document.querySelector("#projects");
        const projectList = projectSection.querySelector("ul");
        for (let i = 0; i < repositories.length; i++) {
            const project = document.createElement("li");
            project.innerText = repositories[i].name;
            projectList.appendChild(project);
        }
    })
    .catch(function(error) {
        console.error("There was a problem loading the projects:", error);
    });
