// app.js

const API_TOKEN = "4bba169b3e3365061d39563419ab23e5016c0f838ba282498439c41a00ef1091";

const codePostalInput = document.getElementById("code-postal");

const communeSelect = document.getElementById("communeSelect");

const validationButton = document.getElementById("validationButton");

const daysSelect = document.getElementById("daysSelect");

async function fetchCommunesByCodePostal(codePostal) {

  try {

    const response = await fetch(
      `https://geo.api.gouv.fr/communes?codePostal=${codePostal}&fields=nom,code`
    );

    const data = await response.json();

    return data;

  } catch (error) {

    console.error("Erreur API :", error);
  }
}

function displayCommunes(data) {

  communeSelect.innerHTML =
    '<option value="">Choisir une commune</option>';

  if (data.length) {

    data.forEach((commune) => {

      const option = document.createElement("option");

      option.value = commune.code;

      option.textContent = ` ${commune.nom}`;

      communeSelect.appendChild(option);
    });

    communeSelect.style.display = "block";

    validationButton.style.display = "block";

  } else {

    const existingMessage =
      document.getElementById("error-message");

    if (!existingMessage) {

      const message = document.createElement("p");

      message.id = "error-message";

      message.textContent =
        " Le code postal saisi n'est pas valide";

      message.classList.add("errorMessage");

      document.body.appendChild(message);
    }

    communeSelect.style.display = "none";

    validationButton.style.display = "none";
  }
}

async function fetchMeteoByCommune(selectedCommune, day) {

  try {

    const response = await fetch(
      `https://api.meteo-concept.com/api/forecast/daily/${day}?token=${API_TOKEN}&insee=${selectedCommune}`
    );

    const data = await response.json();

    return data;

  } catch (error) {

    console.error("Erreur API météo :", error);
  }
}

codePostalInput.addEventListener("input", async () => {

  const codePostal = codePostalInput.value;

  communeSelect.style.display = "none";

  validationButton.style.display = "none";

  if (/^\d{5}$/.test(codePostal)) {

    const data =
      await fetchCommunesByCodePostal(codePostal);

    displayCommunes(data);
  }
});

validationButton.addEventListener("click", async () => {

  const selectedCommune = communeSelect.value;

  const numberOfDays = daysSelect.value;

  if (selectedCommune) {

    document.getElementById("weatherInformation").innerHTML = "";

    for (let i = 0; i < numberOfDays; i++) {

      const data =
        await fetchMeteoByCommune(selectedCommune, i);

      createCard(data);
    }
  }
});