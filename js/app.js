const formulario = document.querySelector("form");
const resultados = document.querySelector(".resultados");
const input = document.querySelector("input");

formulario.addEventListener("submit", (event) => {
  event.preventDefault();

  const cidade = input.value;
  if (cidade == "") {
    alert("preencha o campo");
    return 0;
  }

  mostrarClima(cidade);
});

async function mostrarClima(cidade) {
  try {
    const response = await axios.get(
      "https://api.openweathermap.org/data/2.5/weather",
      {
        params: {
          q: cidade,
          units: "metric",
          lang: "pt_br",
          appid: "039f879fb6002caa8df7a2ff04ebd16e",
        },
      }
    );
    const temperatura = response.data.main.temp;
    const descricao = response.data.weather[0].description;
    const iconCode = response.data.weather[0].icon;
    const iconurl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    resultados.innerHTML = `<p><strong>Cidade:</strong> ${cidade}</p>
      <p><strong>Temperatura:</strong> ${temperatura}°C</p>
      <p><strong>Condição:</strong> ${descricao}</p>
      <img src="${iconurl}" alt="Ícone do clima">
    `;

    input.value = "";
  } catch (error) {
    resultados.innerHTML = "erro ao busacar dados do clima";
    console.error(error);
  }
}
