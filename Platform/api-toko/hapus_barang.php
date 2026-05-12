<?php

header("Content-Type: application/json");

require_once 'koneksi.php';

$data = json_decode(file_get_contents("php://input"), true);

if(isset($data['id'])){

    $id = $data['id'];

    $query = "DELETE FROM barang WHERE id='$id'";

    $result = mysqli_query($koneksi, $query);

    if($result){

        echo json_encode([
            "status" => "success",
            "pesan" => "Data berhasil dihapus"
        ]);

    } else {

        echo json_encode([
            "status" => "error",
            "pesan" => "Gagal menghapus data"
        ]);

    }

} else {

    echo json_encode([
        "status" => "error",
        "pesan" => "ID tidak ditemukan"
    ]);

}
?>