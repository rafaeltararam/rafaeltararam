import readline from 'readline';
import { getBrands, getModels, getYears, getPrice } from './fipe.js';

function prompt(rl, question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => resolve(answer.trim()));
  });
}

async function pickFromList(rl, label, items, codeKey = 'codigo', nameKey = 'nome') {
  if (items.length === 0) {
    throw new Error(`Nenhum resultado encontrado para "${label}".`);
  }

  console.log(`\n--- ${label} ---`);
  items.forEach((item, i) => {
    console.log(`  ${String(i + 1).padStart(4)}. [${item[codeKey]}] ${item[nameKey]}`);
  });

  while (true) {
    const answer = await prompt(rl, `\nDigite o numero (1-${items.length}): `);
    const n = parseInt(answer, 10);
    if (!isNaN(n) && n >= 1 && n <= items.length) {
      return items[n - 1];
    }
    console.log(`  Opcao invalida. Por favor, digite um numero entre 1 e ${items.length}.`);
  }
}

async function selectVehicleType(rl) {
  const types = [
    { id: 'carros',    label: 'Carros (automoveis)' },
    { id: 'motos',     label: 'Motos (motocicletas)' },
    { id: 'caminhoes', label: 'Caminhoes' },
  ];

  console.log('\n=== CONSULTA FIPE - Tabela de Precos ===');
  console.log('\nSelecione o tipo de veiculo:');
  types.forEach((t, i) => console.log(`  ${i + 1}. ${t.label}`));

  while (true) {
    const answer = await prompt(rl, '\nDigite o numero (1-3): ');
    const n = parseInt(answer, 10);
    if (!isNaN(n) && n >= 1 && n <= types.length) {
      return types[n - 1].id;
    }
    console.log('  Opcao invalida. Digite 1, 2 ou 3.');
  }
}

function displayPrice(data) {
  const sep = '\u2500'.repeat(50);
  console.log('\n' + sep);
  console.log('  RESULTADO FIPE');
  console.log(sep);
  console.log(`  Marca         : ${data.Marca}`);
  console.log(`  Modelo        : ${data.Modelo}`);
  console.log(`  Ano           : ${data.AnoModelo}`);
  console.log(`  Combustivel   : ${data.Combustivel}`);
  console.log(`  Codigo FIPE   : ${data.CodigoFipe}`);
  console.log(`  Referencia    : ${data.MesReferencia}`);
  console.log(sep);
  console.log(`  PRECO FIPE    : ${data.Valor}`);
  console.log(sep + '\n');
}

async function main() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  try {
    const tipo = await selectVehicleType(rl);

    console.log('\nBuscando marcas...');
    const brands = await getBrands(tipo);
    const brand = await pickFromList(rl, 'MARCAS', brands);

    console.log('\nBuscando modelos...');
    const models = await getModels(tipo, brand.codigo);
    const model = await pickFromList(rl, 'MODELOS', models);

    console.log('\nBuscando anos...');
    const years = await getYears(tipo, brand.codigo, model.codigo);
    const year = await pickFromList(rl, 'ANOS DISPONIVEIS', years);

    console.log('\nBuscando preco FIPE...');
    const priceData = await getPrice(tipo, brand.codigo, model.codigo, year.codigo);

    displayPrice(priceData);
  } catch (err) {
    console.error('\nErro:', err.message);
    process.exitCode = 1;
  } finally {
    rl.close();
  }
}

main();
