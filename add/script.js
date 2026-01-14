const titleInput = document.getElementById("ad-title");
const descriptionInput = document.getElementById("ad-description");
const priceInput = document.getElementById("ad-price");
const cityInput = document.getElementById("ad-city");
const adImgInput = document.getElementById("ad-img");
const addButton = document.getElementById("add-btn");
const message = document.getElementById("msg");

addButton.addEventListener("click", async () => {
  message.className = "";
  message.style.display = "none";

  if (
    !titleInput.value.trim() ||
    !descriptionInput.value.trim() ||
    !priceInput.value ||
    !cityInput.value.trim() ||
    !adImgInput.value.trim()
  ) {
    message.innerText = "⚠️ Privaloma užpildyti visus laukus!";
    message.classList.add("show", "error");
    message.style.display = "flex";
    return;
  }

  const ad = {
    title: titleInput.value,
    description: descriptionInput.value,
    price: Number(priceInput.value),
    city: cityInput.value,
    ad_img: adImgInput.value,
  };

  const originalBtnText = addButton.innerText;
  addButton.disabled = true;
  addButton.innerText = "Siunčiama...";

  try {
    const response = await fetch(
      `https://696617f6f6de16bde44c2e93.mockapi.io/ads`,
      {
        method: "POST",
        body: JSON.stringify(ad),
        headers: { "Content-Type": "application/json" },
      }
    );

    if (response.ok) {
      message.innerText = "✅ Skelbimas sėkmingai pridėtas!";
      message.classList.add("show", "success");
      message.style.display = "flex";

      setTimeout(() => {
        window.location.replace("../index.html");
      }, 2000);
    } else {
      throw new Error("Serverio klaida");
    }
  } catch (error) {
    console.error(error);
    message.innerText = "❌ Klaida siunčiant duomenis. Bandykite dar kartą.";
    message.classList.add("show", "error");
    message.style.display = "flex";

    addButton.disabled = false;
    addButton.innerText = originalBtnText;
  }
});
