const BASE_URL = 'https://parallelum.com.br/fipe/api/v1';

async function apiFetch(path) {
  const url = `${BASE_URL}${path}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`FIPE API error: HTTP ${response.status} for ${url}`);
  }
  return response.json();
}

/**
 * List all brands for a given vehicle type.
 * @param {'carros'|'motos'|'caminhoes'} tipo
 * @returns {Promise<Array<{codigo: string, nome: string}>>}
 */
export async function getBrands(tipo) {
  return apiFetch(`/${tipo}/marcas`);
}

/**
 * List all models for a given brand.
 * @param {'carros'|'motos'|'caminhoes'} tipo
 * @param {string} brandCode
 * @returns {Promise<Array<{codigo: number, nome: string}>>}
 */
export async function getModels(tipo, brandCode) {
  const data = await apiFetch(`/${tipo}/marcas/${brandCode}/modelos`);
  return data.modelos;
}

/**
 * List available years for a given model.
 * @param {'carros'|'motos'|'caminhoes'} tipo
 * @param {string} brandCode
 * @param {number|string} modelCode
 * @returns {Promise<Array<{codigo: string, nome: string}>>}
 */
export async function getYears(tipo, brandCode, modelCode) {
  return apiFetch(`/${tipo}/marcas/${brandCode}/modelos/${modelCode}/anos`);
}

/**
 * Get the FIPE price for a specific vehicle/year combination.
 * @param {'carros'|'motos'|'caminhoes'} tipo
 * @param {string} brandCode
 * @param {number|string} modelCode
 * @param {string} yearCode  e.g. "2021-1"
 * @returns {Promise<{Valor: string, Marca: string, Modelo: string, AnoModelo: number, Combustivel: string, CodigoFipe: string, MesReferencia: string}>}
 */
export async function getPrice(tipo, brandCode, modelCode, yearCode) {
  return apiFetch(
    `/${tipo}/marcas/${brandCode}/modelos/${modelCode}/anos/${yearCode}`
  );
}
