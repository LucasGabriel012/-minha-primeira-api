const botaoBuscar = document.querySelector("#btnBuscar");
const campoCep = document.querySelector("input");
const areaResultado = document.querySelector("#resultado");

botaoBuscar.addEventListener("click", function () {

    const cepDigitado = campoCep.value.trim();

    if (cepDigitado === "") {
        areaResultado.innerHTML = "Informe um CEP.";
        return;
    }

    if (!/^\d{8}$/.test(cepDigitado)) {
        areaResultado.innerHTML = "O CEP deve ter 8 números.";
        return;
    }

    fetch(`https://cep.awesomeapi.com.br/json/${cepDigitado}`)
        .then(function (resposta) {

            if (resposta.status === 200) {
                return resposta.json();
            } else if (resposta.status === 400) {
                areaResultado.innerHTML = "CEP inválido.";
            } else if (resposta.status === 404) {
                areaResultado.innerHTML = "CEP não encontrado.";
            }

        })
        .then(function (dados) {

            if (dados) {
                areaResultado.innerHTML = `
                    <p><strong>CEP:</strong> ${dados.cep}</p>
                    <p><strong>Logradouro:</strong> ${dados.address}</p>
                    <p><strong>Bairro:</strong> ${dados.district}</p>
                    <p><strong>Cidade:</strong> ${dados.city}</p>
                    <p><strong>Estado:</strong> ${dados.state}</p>
                    <p><strong>DDD:</strong> ${dados.ddd}</p>
                `;
            }

        })
        .catch(function () {
            areaResultado.innerHTML = "Erro na conexão com o servidor.";
        });

});