<?php

header("Content-Type: application/json");

require_once 'koneksi.php';

$data = json_decode(file_get_contents("php://input"), true);

if(
    isset($data['id']) &&
    isset($data['nama_barang']) &&
    isset($data['harga'])
){

    $id = $data['id'];
    $nama = $data['nama_barang'];
    $harga = $data['harga'];

    $query = "UPDATE barang 
              SET nama_barang='$nama',
              harga='$harga'
              WHERE id='$id'";

    $result = mysqli_query($koneksi, $query);

    if($result){

        echo json_encode([
            "status" => "success",
            "pesan" => "Data berhasil diupdate"
        ]);

    } else {

        echo json_encode([
            "status" => "error",
            "pesan" => "Gagal update data"
        ]);

    }

} else {

    echo json_encode([
        "status" => "error",
        "pesan" => "Data tidak lengkap"
    ]);

}
?>