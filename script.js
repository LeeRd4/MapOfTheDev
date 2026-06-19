document.addEventListener("DOMContentLoaded", () => {

  const projects = document.querySelectorAll(".project");

  const projTitle = document.getElementById("proj-title");
  const projDesc = document.getElementById("proj-desc");
  const projDate = document.getElementById("proj-date");
  const projAuthor = document.getElementById("proj-author");
  const projLink = document.getElementById("proj-link");

  const projectInfo = document.getElementById("project-info");
  const emptyState = document.getElementById("empty-state");

  projects.forEach(project => {

    project.addEventListener("click", () => {

      projTitle.textContent = project.dataset.name;
      projDesc.textContent = project.dataset.desc;
      projDate.textContent = project.dataset.date;
      projAuthor.textContent = project.dataset.author;

      projLink.href = project.dataset.link;

      projectInfo.classList.remove("hidden");
      emptyState.style.display = "none";
    });

  });

});