const adWrapper = document.getElementById("ad");
const message = document.getElementById("msg");

const modal = document.getElementById("delete-modal");
const modalCancel = document.getElementById("modal-cancel");
const modalConfirm = document.getElementById("modal-confirm");

const url = new URL(window.location.href);
const id = url.searchParams.get("id");

const buildScreen = async () => {
  if (!id) {
    adWrapper.innerHTML = `<p style="text-align:center; padding:50px;">Klaida: Nenurodytas skelbimo ID.</p>`;
    return;
  }

  try {
    const response = await fetch(
      `https://696617f6f6de16bde44c2e93.mockapi.io/ads/${id}`
    );
    if (!response.ok) throw new Error("Skelbimas nerastas");

    const ad = await response.json();

    adWrapper.innerHTML = `
      <div class="ad-view-top-content">
          <div class="ad-view-image">
              <img src="${ad.ad_img}" alt="${ad.title}">
          </div>
          
          <div class="ad-view-content">
              <h1 class="ad-view-title">${ad.title}</h1>
              <div class="ad-view-price-large">${ad.price} €</div>
              
              <div class="ad-view-meta">
                  <div class="meta-item">
                      Miestas: <strong>${ad.city}</strong>
                  </div>
              </div>

              <div class="ad-actions">
                  <button id="delete-btn" class="delete-btn">Ištrinti skelbimą</button>
              </div>
          </div>
      </div>

      <div class="ad-view-description-full">
          <h3 class="section-title">Skelbimo aprašymas</h3>
          <div class="ad-description-text">${ad.description}</div>
      </div>
    `;

    document.getElementById("delete-btn").addEventListener("click", openModal);
  } catch (error) {
    adWrapper.innerHTML = `
      <div style="text-align: center; padding: 50px;">
        <p>Skelbimas nerastas arba įvyko klaida.</p>
        <a href="../index.html" class="back-btn" style="display: inline-flex; margin-top: 20px; align-items: center; justify-content: center;">Grįžti į pagrindinį</a>
      </div>
    `;
  }
};

const openModal = () => modal.classList.add("show");
const closeModal = () => modal.classList.remove("show");

modalCancel.addEventListener("click", closeModal);

modalConfirm.addEventListener("click", async () => {
  closeModal();

  const deleteBtn = document.getElementById("delete-btn");
  if (deleteBtn) {
    deleteBtn.disabled = true;
    deleteBtn.innerText = "Trinama...";
  }

  try {
    const response = await fetch(
      `https://696617f6f6de16bde44c2e93.mockapi.io/ads/${id}`,
      { method: "DELETE" }
    );

    if (response.ok) {
      message.innerText = "✅ Skelbimas sėkmingai ištrintas!";
      message.className = "msg-success show";
      message.style.display = "flex";

      setTimeout(() => {
        window.location.replace("../index.html");
      }, 2000);
    } else {
      throw new Error();
    }
  } catch (error) {
    message.innerText = "❌ Klaida trinant skelbimą.";
    message.className = "msg-error show";
    message.style.display = "flex";

    if (deleteBtn) {
      deleteBtn.disabled = false;
      deleteBtn.innerText = "Ištrinti skelbimą";
    }
  }
});

window.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});

buildScreen();
