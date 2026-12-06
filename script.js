document.addEventListener("DOMContentLoaded", function () {
 
  const chartFontFamily = '"Tajawal", Arial, sans-serif';
  const sharedChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index',
      intersect: false
    },
    plugins: {
      legend: {
        labels: {
          color: '#374151',
          font: {
            family: chartFontFamily,
            size: 12,
            weight: '700'
          },
          padding: 14
        }
      },
      tooltip: {
        titleFont: {
          family: chartFontFamily,
          size: 13,
          weight: '700'
        },
        bodyFont: {
          family: chartFontFamily,
          size: 12
        },
        backgroundColor: 'rgba(17, 24, 39, 0.95)',
        titleColor: '#ffffff',
        bodyColor: '#ffffff',
        cornerRadius: 10,
        padding: 10
      }
    },
    scales: {
      x: {
        ticks: {
          color: '#4b5563',
          font: {
            family: chartFontFamily,
            size: 12,
            weight: '600'
          },
          maxRotation: 0,
          autoSkip: true
        },
        grid: {
          color: 'rgba(15, 23, 42, 0.08)',
          drawBorder: false
        },
        border: {
          color: 'rgba(15, 23, 42, 0.16)'
        }
      },
      y: {
        beginAtZero: true,
        ticks: {
          color: '#4b5563',
          font: {
            family: chartFontFamily,
            size: 12,
            weight: '600'
          }
        },
        grid: {
          color: 'rgba(15, 23, 42, 0.08)',
          drawBorder: false
        },
        border: {
          color: 'rgba(15, 23, 42, 0.16)'
        }
      }
    },
    elements: {
      line: {
        borderWidth: 2.5,
        tension: 0.25
      },
      point: {
        radius: 3.5,
        hoverRadius: 5,
        borderWidth: 1,
        backgroundColor: 'rgba(45, 74, 62, 1)',
        borderColor: 'rgba(45, 74, 62, 1)'
      }
    }
  };
  // Datos para el gráfico de líneas (se crean solo si existen los canvas en el HTML)
  const dataLine1 = {
    labels: ['Día 1', 'Día 2', 'Día 3', 'Día 4'],
    datasets: [{
      label: 'Km recorridos en Semana 49',
      data: [4, 32, 30, 32],
      borderColor: 'rgba(75, 192, 192, 1)',
      fill: true,
      tension: 0.1
    }]
  };

  const dataLine2 = {
    labels: ['Día 1', 'Día 2', 'Día 3'],
    datasets: [{
      label: 'Km recorridos en Semana 50',
      data: [10, 12, 15],
      borderColor: 'rgba(153, 102, 255, 1)',
      fill: true,
      tension: 0.1
    }]
  };

// Configuración del gráfico de líneas


// Seleccione los contextos de los <canvas> y cree los gráficos
const myChartLine1 = new Chart(document.getElementById('myChart-line-1'), {
  type: 'line',
  data: dataLine1, // Puede cambiar esto a dataLine2 para mostrar el gráfico de la segunda sección
  options: {
    scales: {
      y: {
        beginAtZero: true
      }
    }
  }
});

 const myChartLine2 = new Chart(document.getElementById('myChart-line-2'), {
  type: 'line',
  data: dataLine2,
  options: {
    scales: {
      y: {
        beginAtZero: true
      }
    }
  }
});

const etapas = [
  { nombre: "Etapa 1", fecha: new Date(2026, 11, 7, 8, 0, 0) },
  { nombre: "Etapa 2", fecha: new Date(2026, 11, 8, 8, 0, 0) },
  { nombre: "Etapa 3", fecha: new Date(2026, 11, 9, 8, 0, 0) }
];

const countdownElement = document.getElementById("countdown");

function actualizarCuentaRegresiva() {
  const ahora = new Date();
  const proximaEtapa = etapas.find(etapa => etapa.fecha > ahora);

  if (!proximaEtapa) {
    countdownElement.hidden = true;
    clearInterval(reloj);
    return;
  }

  countdownElement.hidden = false;

  const restante = proximaEtapa.fecha - ahora;
  const dias = Math.floor(restante / (1000 * 60 * 60 * 24));
  const horas = Math.floor((restante / (1000 * 60 * 60)) % 24);
  const minutos = Math.floor((restante / (1000 * 60)) % 60);
  const segundos = Math.floor((restante / 1000) % 60);

  countdownElement.innerHTML = `
    <span class="cuenta-regresiva-titulo">CUENTA REGRESIVA — ${proximaEtapa.nombre}</span>
    <br>
    <span class="cuenta-regresiva-numero">
      ${dias}d : ${horas}h : ${minutos}m : ${segundos}s
    </span>`;
}

const reloj = setInterval(actualizarCuentaRegresiva, 1000);
actualizarCuentaRegresiva();


});
