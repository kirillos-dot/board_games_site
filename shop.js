// загружаем список игр из файла shop.json
fetch("./data/shop.json")
  .then(response => response.json())
  .then(data => {
    // для каждой игры делаем карточку и вставляем все карточки в <ul id="node_for_insert">
    document.querySelector("#node_for_insert").innerHTML = data
      .map(product => `
        <li class="d-flex flex-column m-1 p-2 border bg-body product">
          <img src="${product.img}" alt="${product.title}">
          <h6 class="card-subtitle">${product.title}</h6>
          <p class="card-text">${product.description}</p>
          <p class="card-text">Цена: ${product.price} р.</p>
          <input type="hidden" name="vendor_code" value="${product.vendor_code}">
          <p class="card-text">Количество:
            <input class="w-25" type="number" name="amount" value="0" min="0">
          </p>
        </li>
      `)
      .join("");
  })
  .catch(error => {
    document.querySelector("#node_for_insert").textContent =
      "Товары не загрузились. Откройте сайт через Live Server или GitHub Pages, а не двойным щелчком по файлу.";
    console.log("Ошибка загрузки shop.json:", error);
  });
