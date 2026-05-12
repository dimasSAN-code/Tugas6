async function ambilDataBarang() {

    try {

        const response = await fetch('../api-toko/get_barang.php');

        const hasil = await response.json();

        let html = '';

        hasil.data.forEach(barang => {

            html += `
            
            <tr class="border-b hover:bg-gray-100 transition">

                <td class="p-3 text-center">
                    ${barang.id}
                </td>

                <td class="p-3">
                    ${barang.nama_barang}
                </td>

                <td class="p-3">

                    <div class="flex justify-center">

                        <div class="w-[120px] flex items-center gap-1">

                            <span class="font-medium">
                                Rp
                            </span>

                            <span>
                                ${parseInt(barang.harga).toLocaleString()}
                            </span>

                        </div>

                    </div>

                </td>

                <!-- AKSI -->
                <td class="p-3 min-w-[140px]">

                    <div class="flex gap-2 justify-center">

                        <button
                        onclick="editBarang(
                            ${barang.id},
                            '${barang.nama_barang}',
                            ${barang.harga}
                        )"
                        class="border border-yellow-400 hover:bg-yellow-400 hover:text-white p-2 rounded-lg text-yellow-500 transition duration-200">

                            <svg xmlns="http://www.w3.org/2000/svg"
                            class="w-4 h-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor">

                                <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="2"
                                d="M15.232 5.232l3.536 3.536M9 11l6.232-6.232a2.5 2.5 0 113.536 3.536L12.536 14.536A4 4 0 019.172 16H7v-2.172A4 4 0 018.464 10.536L15 4"/>

                            </svg>

                        </button>

                        <button
                        onclick="hapusBarang(${barang.id})"
                        class="border border-red-400 hover:bg-red-500 hover:text-white p-2 rounded-lg text-red-500 transition duration-200">

                            <svg xmlns="http://www.w3.org/2000/svg"
                            class="w-4 h-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor">

                                <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="2"
                                d="M6 7h12M10 11v6M14 11v6M9 7V4h6v3"/>

                            </svg>

                        </button>

                    </div>

                </td>

            </tr>

            `;
        });

        document.getElementById('tabel-barang').innerHTML = html;

    } catch (error) {

        console.log('Gagal ambil data:', error);

    }

}

ambilDataBarang();


// TAMBAH DATA
const form = document.getElementById('formBarang');

if(form){

    form.addEventListener('submit', async function(e){

        e.preventDefault();

        const nama = document.getElementById('nama_barang').value;

        const harga = document.getElementById('harga').value;

        try {

            const response = await fetch('../api-toko/tambah_barang.php', {

                method: 'POST',

                headers: {
                    'Content-Type': 'application/json'
                },

                body: JSON.stringify({

                    nama_barang: nama,
                    harga: harga

                })

            });

            const hasil = await response.json();

            if(hasil.status === 'success'){

                alert('Data berhasil ditambahkan');

                form.reset();

                ambilDataBarang();

            } else {

                alert('Gagal: ' + hasil.pesan);

            }

        } catch(error){

            console.log(error);

            alert('Error koneksi');

        }

    });

}



// HAPUS DATA
async function hapusBarang(id){

    const yakin = confirm('Yakin ingin menghapus data ini?');

    if(!yakin){
        return;
    }

    try {

        const response = await fetch('../api-toko/hapus_barang.php', {

            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({
                id: id
            })

        });

        const hasil = await response.json();

        if(hasil.status === 'success'){

            alert('Data berhasil dihapus');

            ambilDataBarang();

        } else {

            alert('Gagal menghapus data');

        }

    } catch(error){

        console.log(error);

    }

}



// MODAL EDIT
function editBarang(id, nama, harga){

    document.getElementById('modalEdit')
    .classList.remove('hidden');

    document.getElementById('edit_id').value = id;

    document.getElementById('edit_nama').value = nama;

    document.getElementById('edit_harga').value = harga;

}

function tutupModal(){

    document.getElementById('modalEdit')
    .classList.add('hidden');

}



// UPDATE DATA
async function updateBarang(){

    const id = document.getElementById('edit_id').value;

    const nama = document.getElementById('edit_nama').value;

    const harga = document.getElementById('edit_harga').value;

    try {

        const response = await fetch('../api-toko/edit_barang.php', {

            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({

                id: id,
                nama_barang: nama,
                harga: harga

            })

        });

        const hasil = await response.json();

        if(hasil.status === 'success'){

            alert('Data berhasil diupdate');

            tutupModal();

            ambilDataBarang();

        } else {

            alert('Gagal update data');

        }

    } catch(error){

        console.log(error);

    }

}