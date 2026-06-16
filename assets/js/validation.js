function semakEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function paparMesej(elemen, teks, jenis) {
  elemen.textContent = teks;
  elemen.className = 'status-message ' + jenis;
}

function janaUsername(nama) {
  return nama
    .trim()
    .split(/\s+/)[0]
    .replace(/[^a-zA-Z0-9]/g, '')
    .toLowerCase();
}

const daftarForm = document.getElementById('daftarForm');
const loginForm = document.getElementById('loginForm');

if (daftarForm) {
  daftarForm.addEventListener('submit', async function (event) {
    event.preventDefault();

    const nama = document.getElementById('nama').value.trim();
    const email = document.getElementById('email').value.trim();
    const mesej = document.getElementById('mesej');

    if (!nama || !email) {
      paparMesej(mesej, 'Sila lengkapkan nama dan e-mel.', 'error');
      return;
    }

    if (nama.length < 3) {
      paparMesej(mesej, 'Nama pelajar mestilah sekurang-kurangnya 3 aksara.', 'error');
      return;
    }

    if (!semakEmail(email)) {
      paparMesej(mesej, 'Format e-mel tidak sah.', 'error');
      return;
    }

    try {
      paparMesej(mesej, 'Sedang POST data daftar ke API...', 'success');

      const dataBaru = {
        name: nama,
        username: janaUsername(nama),
        email: email
      };

      const response = await fetch('https://jsonplaceholder.typicode.com/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(dataBaru)
      });

      if (!response.ok) {
        throw new Error('Gagal menghantar data ke API.');
      }

      const hasilAPI = await response.json();
      console.log('Respons POST API:', hasilAPI);

      const senaraiPelajar = JSON.parse(localStorage.getItem('pelajarTempatan')) || [];
      const emailSudahAda = senaraiPelajar.some(function (pelajar) {
        return pelajar.email.toLowerCase() === email.toLowerCase();
      });

      if (emailSudahAda) {
        paparMesej(mesej, 'E-mel ini sudah didaftarkan dalam sistem tempatan.', 'error');
        return;
      }

      const rekodTempatan = {
        id: hasilAPI.id || Date.now(),
        name: nama,
        username: dataBaru.username,
        email: email,
        phone: '-',
        address: {
          city: 'Data Daftar Tempatan'
        }
      };

      senaraiPelajar.push(rekodTempatan);
      localStorage.setItem('pelajarTempatan', JSON.stringify(senaraiPelajar));

      console.log('Data disimpan localStorage:', senaraiPelajar);
      paparMesej(
        mesej,
        'Pendaftaran berjaya. Username anda: ' + rekodTempatan.username + '. Data telah POST ke API dan disimpan.',
        'success'
      );
      daftarForm.reset();
    } catch (error) {
      console.error('Ralat daftar:', error);
      paparMesej(mesej, 'Ralat berlaku semasa pendaftaran. Sila semak internet atau API.', 'error');
    }
  });
}

if (loginForm) {
  loginForm.addEventListener('submit', async function (event) {
    event.preventDefault();

    const username = document.getElementById('loginUsername').value.trim();
    const email = document.getElementById('loginEmail').value.trim();
    const mesej = document.getElementById('loginMesej');

    if (!username || !email) {
      paparMesej(mesej, 'Sila lengkapkan username dan e-mel.', 'error');
      return;
    }

    if (!semakEmail(email)) {
      paparMesej(mesej, 'Format e-mel tidak sah.', 'error');
      return;
    }

    try {
      paparMesej(mesej, 'Sedang menyemak username dan e-mel dengan data API...', 'success');

      const response = await fetch('https://jsonplaceholder.typicode.com/users');

      if (!response.ok) {
        throw new Error('Gagal mendapatkan data API.');
      }

      const dataAPI = await response.json();
      const dataTempatan = JSON.parse(localStorage.getItem('pelajarTempatan')) || [];
      const semuaData = [...dataAPI, ...dataTempatan];

      console.log('Data semakan login:', semuaData);

      const akaun = semuaData.find(function (pelajar) {
        return pelajar.username.toLowerCase() === username.toLowerCase() &&
               pelajar.email.toLowerCase() === email.toLowerCase();
      });

      if (!akaun) {
        paparMesej(mesej, 'Login gagal. Username dan e-mel tidak sepadan dengan data JSON/API.', 'error');
        return;
      }

      localStorage.setItem('loginPelajar', JSON.stringify(akaun));
      console.log('Log masuk berjaya:', akaun);
      paparMesej(mesej, 'Log masuk berjaya. Data sepadan dengan JSON/API. Anda akan dibawa ke halaman carian.', 'success');

      setTimeout(function () {
        window.location.href = 'carian.html';
      }, 900);
    } catch (error) {
      console.error('Ralat login:', error);
      paparMesej(mesej, 'Ralat berlaku semasa semakan login. Sila semak internet atau API.', 'error');
    }
  });
}
