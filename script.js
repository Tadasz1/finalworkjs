const adsWrapper = document.getElementById("ads");

const buildScreen = async () => {
  const response = await fetch(
    "https://696617f6f6de16bde44c2e93.mockapi.io/ads"
  );

  let ads = await response.json();

  ads.sort((a, b) => {
    return parseFloat(a.price) - parseFloat(b.price);
  });

  adsWrapper.innerHTML = "";

  ads.forEach((r) => {
    const card = document.createElement("a");

    card.classList.add("card");

    card.href = `./ad/index.html?id=${r.id}`;

    card.innerHTML = `

      <div class="card-image-wrapper">

        <img src="${r.ad_img}" alt="${r.title}">

      </div>

      <div class="card-info">

        <h1>${r.title}</h1>

        <p class="card-description">${r.description}</p>

        <p class="card-location">${r.city}</p>

        <div class="card-price">${r.price} €</div>

      </div>

    `;

    adsWrapper.append(card);
  });
};

buildScreen();
