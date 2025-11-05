import PromptSync from "prompt-sync";

const prompt = PromptSync();


const moneda = prompt("Ingrese la sigla de la moneda (por ejemplo: ARS, EUR, BRL): ").toUpperCase();


const url = "https://api.exchangerate.fun/latest";


async function cotizacion() {
  try {
    const response = await fetch(url);
    const data = await response.json();

    
    const tasaUSD = data.rates.USD;
    const tasaMoneda = data.rates[moneda];

    if (!tasaMoneda) {
      console.log("No se encontró esa sigla de moneda. Verifica e intenta nuevamente.");
      return;
    }

    
    const valorEnUSD = tasaUSD / tasaMoneda;

    console.log(`1 ${moneda} equivale a ${valorEnUSD.toFixed(4)} USD`);
  } catch (error) {
    console.error("Error al obtener los datos:", error.message);
  }
}

cotizacion();