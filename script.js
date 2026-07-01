// Seletores de Tela
const loginBox = document.querySelector("#login-box");
const walletBox = document.querySelector("#wallet-box");
const loginForm = document.querySelector("#login-form");
const loginError = document.querySelector("#login-error");

// Seletores do Dashboard
const btcElement = document.querySelector("#btc-price");
const ethElement = document.querySelector("#eth-price");
const solElement = document.querySelector("#sol-price");
const totalBalanceElement = document.querySelector("#total-balance");

// Saldo fictício que o usuário possui na carteira
const userBalance = {
  btc: 0.0523 // Exemplo: Usuário tem 0.0523 BTC
};

// Função para formatar moeda
const formatCurrency = (value, locale, currency) => {
  return parseFloat(value).toLocaleString(locale, { style: 'currency', currency });
};

// Função para buscar preços na Binance
async function fetchCryptoPrices() {
  try {
    const urls = [
      'https://api.binance.com/api/v3/ticker/price?symbol=BTCBRL',
      'https://api.binance.com/api/v3/ticker/price?symbol=BTCUSDT',
      'https://api.binance.com/api/v3/ticker/price?symbol=ETHBRL',
      'https://api.binance.com/api/v3/ticker/price?symbol=ETHUSDT',
      'https://api.binance.com/api/v3/ticker/price?symbol=SOLBRL',
      'https://api.binance.com/api/v3/ticker/price?symbol=SOLUSDT'
    ];

    const responses = await Promise.all(urls.map(url => fetch(url)));
    const data = await Promise.all(responses.map(res => res.json()));

    const btcRawBRL = data[0].price;

    // Formatações para exibição
    const btcBRL = formatCurrency(btcRawBRL, 'pt-BR', 'BRL');
    const btcUSD = formatCurrency(data[1].price, 'en-US', 'USD');
    const ethBRL = formatCurrency(data[2].price, 'pt-BR', 'BRL');
    const ethUSD = formatCurrency(data[3].price, 'en-US', 'USD');
    const solBRL = formatCurrency(data[4].price, 'pt-BR', 'BRL');
    const solUSD = formatCurrency(data[5].price, 'en-US', 'USD');

    // Atualiza a tabela de cotações
    btcElement.innerText = `${btcBRL} | ${btcUSD}`;
    ethElement.innerText = `${ethBRL} | ${ethUSD}`;
    solElement.innerText = `${solBRL} | ${solUSD}`;

    // Calcula o saldo total baseado na cotação atual do Bitcoin
    const totalEstBRL = userBalance.btc * parseFloat(btcRawBRL);
    totalBalanceElement.innerText = formatCurrency(totalEstBRL, 'pt-BR', 'BRL');

  } catch (error) {
    console.error('Erro ao atualizar dados da carteira:', error);
  }
}

// Evento de envio do formulário de Login
loginForm.addEventListener("submit", function(event) {
  event.preventDefault(); // Evita que a página recarregue

  const usernameInput = document.querySelector("#username").value;
  const passwordInput = document.querySelector("#password").value;

  // Validação das credenciais solicitadas
  if (usernameInput === "vtr" && passwordInput === "444") {
    // Esconde a tela de login e mostra a carteira
    loginBox.style.display = "none";
    walletBox.style.display = "block";

    // Inicializa o rastreador financeiro em tempo real
    fetchCryptoPrices();
    setInterval(fetchCryptoPrices, 2000);
  } else {
    // Exibe mensagem de erro caso os dados estejam incorretos
    loginError.innerText = "Usuário ou senha incorretos.";
  }
});