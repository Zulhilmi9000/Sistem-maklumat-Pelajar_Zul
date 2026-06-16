function paparStatus(teks, jenis) {
  const status = document.getElementById('status');
  status.textContent = teks;
  status.className = 'status-message ' + jenis;
}

function binaKadPelajar(pelajar) {
  const card = document.createElement('article');
  card.className = 'card';

  card.innerHTML = `
    <h3>${pelajar.name}</h3>
    <p><strong>ID:</strong> ${pelajar.id}</p>
    <p><strong>Username:</strong> ${pelajar.username || '-'}</p>
    <p><strong>E-mel:</strong> ${pelajar.email}</p>
  `;

  return card;
}

async function dapatkanData() {
  const senaraiPelajar = document.getElementById('senaraiPelajar');
  const keyword = document.getElementById('keyword').value.trim().toLowerCase();

  senaraiPelajar.innerHTML = '';

  if (keyword !== '' && keyword.length < 2) {
    paparStatus('Sila masukkan sekurang-kurangnya 2 aksara untuk carian.', 'error');
    return;
  }

  try {
    paparStatus('Sedang mendapatkan data daripada API...', 'success');

    const response = await fetch('https://jsonplaceholder.typicode.com/users');

    if (!response.ok) {
      throw new Error('Gagal mendapatkan data daripada API.');
    }

    const dataAPI = await response.json();
    const dataTempatan = JSON.parse(localStorage.getItem('pelajarTempatan')) || [];

    console.log('Struktur data API:', dataAPI);
    console.log('Data daftar tempatan:', dataTempatan);

    const semuaData = [...dataAPI, ...dataTempatan];
    const hasilCarian = semuaData.filter(function (pelajar) {
      return pelajar.name.toLowerCase().includes(keyword) || pelajar.email.toLowerCase().includes(keyword);
    });

    if (hasilCarian.length === 0) {
      paparStatus('Tiada maklumat pelajar dijumpai.', 'error');
      return;
    }

    hasilCarian.forEach(function (pelajar) {
      senaraiPelajar.appendChild(binaKadPelajar(pelajar));
    });

    paparStatus(hasilCarian.length + ' rekod berjaya dipaparkan.', 'success');
  } catch (error) {
    console.error('Ralat API:', error);
    paparStatus('Ralat berlaku. Sila semak sambungan internet atau API.', 'error');
  }
}

const btnData = document.getElementById('btnData');
if (btnData) {
  btnData.addEventListener('click', dapatkanData);
}
