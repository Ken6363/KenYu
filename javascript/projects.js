async function loadProjects() {
  const file = await fetch("/data/projects.json");
  const projects = await file.json();
  const grid = document.querySelector(".projects .grid");
	console.log(projects);
  projects.forEach((project) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
			<div class="info">
        <h2>${project.title}</h2>
        <p>${project.description[0]}</p>
        <span>${project.technologies.join(" · ")}</span>
      </div>
      <a href="/projects/${project.id}.html" class="more">More →</a>`;
			grid.appendChild(card);
  });
}
loadProjects();
