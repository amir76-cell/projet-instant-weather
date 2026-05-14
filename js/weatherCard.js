// weatherCard.js

function createCard(data) {

  const weatherSection =
    document.getElementById("weatherInformation");

  const requestSection =
    document.getElementById("cityForm");

  const latitudeCheck =
    document.getElementById("latitudeCheck");

  const longitudeCheck =
    document.getElementById("longitudeCheck");

  const rainCheck =
    document.getElementById("rainCheck");

  const windCheck =
    document.getElementById("windCheck");

  const windDirectionCheck =
    document.getElementById("windDirectionCheck");

  let weatherCard =
    document.createElement("div");

  weatherCard.classList.add("weatherCard");

  weatherCard.innerHTML = `

    <h2> ${data.city.name}</h2>

    <p>${data.forecast.datetime}</p>

    <p>🌡 Température minimale :
      ${data.forecast.tmin}°C
    </p>

    <p>☀ Température maximale :
      ${data.forecast.tmax}°C
    </p>

    <p>🌧 Probabilité de pluie :
      ${data.forecast.probarain}%
    </p>

    <p> Ensoleillement :
      ${displayHours(data.forecast.sun_hours)}
    </p>
  `;

  if (latitudeCheck.checked) {

    weatherCard.innerHTML += `
      <p> Latitude :
        ${data.city.latitude}
      </p>
    `;
  }

  if (longitudeCheck.checked) {

    weatherCard.innerHTML += `
      <p> Longitude :
        ${data.city.longitude}
      </p>
    `;
  }

  if (rainCheck.checked) {

    weatherCard.innerHTML += `
      <p>🌧 Cumul pluie :
        ${data.forecast.rr10} mm
      </p>
    `;
  }

  if (windCheck.checked) {

    weatherCard.innerHTML += `
      <p> Vent moyen :
        ${data.forecast.wind10m} km/h
      </p>
    `;
  }

  if (windDirectionCheck.checked) {

    weatherCard.innerHTML += `
      <p> Direction vent :
        ${data.forecast.dirwind10m}°
      </p>
    `;
  }

  weatherSection.appendChild(weatherCard);

  let reloadButton =
    document.createElement("button");

  reloadButton.textContent =
    "Nouvelle recherche";

  reloadButton.classList.add("reloadButton");

  reloadButton.addEventListener("click", () => {

    location.reload();
  });

  requestSection.style.display = "none";

  weatherSection.style.display = "flex";

  if (!document.querySelector(".reloadButton")) {

    weatherSection.appendChild(reloadButton);
  }
}

function displayHours(sunHours) {

  return sunHours +
    (sunHours > 1 ? " heures" : " heure");
}