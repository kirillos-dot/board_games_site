// загружаем данные о программе и людях из файла program.json
fetch("./data/program.json")
  .then(response => response.json())
  .then(data => {
    // информация о программе
    document.querySelector("#program-title").textContent = data.program.title;
    document.querySelector("#program-description").textContent = data.program.description;
    document.querySelector("#program-details").textContent = data.program.details;
    document.querySelector("#programUrl").href = data.program.programUrl;

    // карточки людей: студент, руководитель, менеджер
    document.querySelector("#people-list").innerHTML = data.people
      .map(person => `
        <div class="d-flex flex-column m-1 p-2 border bg-body person">
          <img src="${person.photo}" alt="${person.role}">
          <p class="card-subtitle text-secondary">${person.role}</p>
          <h6 class="card-title">${person.name}</h6>
          <p class="card-text">${person.note}</p>
          <a href="mailto:${person.email}">${person.email}</a>
          ${person.links.map(link => `<a href="${link.url}" target="_blank">${link.text}</a>`).join("")}
        </div>
      `)
      .join("");
  })
  .catch(error => {
    // если файл не загрузился, пишем об этом прямо на странице
    document.querySelector("#program-title").textContent =
      "Данные не загрузились. Откройте сайт через Live Server или GitHub Pages, а не двойным щелчком по файлу.";
    console.log("Ошибка загрузки program.json:", error);
  });
