const body = document.querySelector("body");
const newFooter = document.createElement("footer");
body.appendChild(newFooter);
const today = new Date();
const thisYear = today.getFullYear();
const footer = document.querySelector("footer");
const copyright = document.createElement("p");
copyright.innerHTML = `© ${thisYear} Michael Thompson`;
footer.appendChild(copyright);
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
const messageForm = document.querySelector('[name="leave_message"]');
messageForm.addEventListener("submit", function(event) {
const messageForm = document.querySelector('[name="leave_message"]');
messageForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const usersName = event.target.usersName.value;
    const usersEmail = event.target.usersEmail.value;
    const usersMessage = event.target.usersMessage.value;
    console.log(usersName);
    console.log(usersEmail);
    console.log(usersMessage);
    const messageSection = document.querySelector("#messages");
    const messageList = messageSection.querySelector("ul");
    const newMessage = document.createElement("li");
    newMessage.innerHTML = `<a href="mailto:${usersEmail}">${usersName}</a>: <span>${usersMessage}</span>`;
    const removeButton = document.createElement("button");
    removeButton.innerText = "remove";
    removeButton.setAttribute("type", "button");
    removeButton.addEventListener("click", function(event) {
        const entry = event.target.parentNode;
        entry.remove();
    });
    newMessage.appendChild(removeButton);
    messageList.appendChild(newMessage);
    messageForm.reset();
});
    event.preventDefault();
    const usersName = event.target.usersName.value;
    const usersEmail = event.target.usersEmail.value;
    const usersMessage = event.target.usersMessage.value;
    console.log(usersName);
    console.log(usersEmail);
    console.log(usersMessage);
});
