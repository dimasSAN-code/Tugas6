<?php

$host = "sql313.infinityfree.com";
$user = "if0_41753706";
$pass = "";
$db   = "if0_41753706_db_toko";

$koneksi = mysqli_connect($host, $user, $pass, $db);

if (!$koneksi) {
    die("Koneksi gagal: " . mysqli_connect_error());
}

?>