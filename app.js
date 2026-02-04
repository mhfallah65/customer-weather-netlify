// 🔒 مختصات ثابت مشتری
const LAT = 35.6892;   // مثال: تهران
const LON = 51.3890;

const url = `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&daily=temperature_2m_max,temperature_2m_min&timezone=auto`;

fetch(url)
  .then(res => res.json())
  .then(data => {
    const labels = data.daily.time;
    const tmax = data.daily.temperature_2m_max;
    const tmin = data.daily.temperature_2m_min;

    new Chart(document.getElementById('tempChart'), {
      type: 'line',
      data: {
        labels: labels,
        datasets: [
          { label: 'Max Temp', data: tmax },
          { label: 'Min Temp', data: tmin }
        ]
      }
    });
  });
