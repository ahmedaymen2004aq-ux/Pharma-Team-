<?php
$host = "127.0.0.1";
$user = "root";
$password = "";
$dbname = "pharma_team_db";

// إنشاء الاتصال
$conn = new mysqli($host, $user, $password, $dbname);

// التأكد من أن الاتصال يعمل بدون مشاكل
if ($conn->connect_error) {
    die(json_encode(["error" => "فشل الاتصال بقاعدة البيانات: " . $conn->connect_error]));
}

// ضبط الترميز لدعم اللغة العربية بشكل صحيح
$conn->set_charset("utf8mb4");
?>
