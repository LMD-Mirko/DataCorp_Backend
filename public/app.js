// public/app.js
// Obtiene datos de /api/clientes y dibuja tres gráficos en español usando Chart.js

async function fetchClientes() {
  const res = await fetch('/api/clientes');
  return res.json();
}

function agruparPorRangoCompras(clientes) {
  const ranges = { '0': 0, '1-5': 0, '6-10': 0, '>10': 0 };
  clientes.forEach(c => {
    const n = c.compras || 0;
    if (n === 0) ranges['0']++;
    else if (n <= 5) ranges['1-5']++;
    else if (n <= 10) ranges['6-10']++;
    else ranges['>10']++;
  });
  return ranges;
}

function construirHistograma(edades) {
  // bins por década: 0-9,10-19,... hasta 80+
  const bins = new Array(9).fill(0);
  edades.forEach(e => {
    const idx = Math.min(8, Math.floor((e || 0) / 10));
    bins[idx]++;
  });
  const labels = ['0-9','10-19','20-29','30-39','40-49','50-59','60-69','70-79','80+'];
  return { labels, bins };
}

function crearGraficoBarras(ctx, labels, data, titulo) {
  return new Chart(ctx, {
    type: 'bar',
    data: { labels, datasets: [{ label: titulo, data, backgroundColor: 'rgba(54,162,235,0.6)' }] },
    options: { responsive:true, plugins:{ legend:{ display:false } } }
  });
}

function crearGraficoPastel(ctx, labels, data) {
  return new Chart(ctx, {
    type: 'pie',
    data: { labels, datasets: [{ data, backgroundColor: ['#4e79a7','#f28e2b','#e15759','#76b7b2'] }] },
    options: { responsive:true }
  });
}

(async function init() {
  try {
    const res = await fetchClientes();
    if (!res.success) throw new Error(res.message || 'Error al leer clientes');

    const clientes = res.data || [];

    // Compras por cliente (top 20)
    const sorted = clientes.slice().sort((a,b) => (b.compras||0) - (a.compras||0));
    const top = sorted.slice(0,20);
    const labelsCompras = top.map(c => c.nombre || '(sin nombre)');
    const dataCompras = top.map(c => c.compras || 0);
    crearGraficoBarras(document.getElementById('comprasPorCliente'), labelsCompras, dataCompras, 'Compras');

    // Histograma de edades
    const edades = clientes.map(c => c.edad || 0);
    const hist = construirHistograma(edades);
    crearGraficoBarras(document.getElementById('histogramaEdad'), hist.labels, hist.bins, 'Clientes');

    // Pastel por rangos de compras
    const ranges = agruparPorRangoCompras(clientes);
    const labelsR = Object.keys(ranges);
    const dataR = Object.values(ranges);
    crearGraficoPastel(document.getElementById('pastelRangos'), labelsR, dataR);

    // Películas: obtener y mostrar top por vistas
    const resP = await fetch('/api/peliculas');
    const jsonP = await resP.json();
    if (jsonP.success) {
      const pelis = jsonP.data || [];
      const topP = pelis.slice().sort((a,b) => (b.vistas||0) - (a.vistas||0)).slice(0,10);
      const labelsP = topP.map(p => p.titulo || '(sin título)');
      const dataP = topP.map(p => p.vistas || 0);
      crearGraficoBarras(document.getElementById('peliculasVistas'), labelsP, dataP, 'Vistas');
    }

  } catch (err) {
    console.error(err);
    document.body.insertAdjacentHTML('beforeend', `<p style="color:darkred">Error cargando datos: ${err.message}</p>`);
  }
})();
