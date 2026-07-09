<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
require_once 'db.php';

$p_name = $_POST['patient_name'] ?? '';
$c_name = $_POST['clinic_name'] ?? '';
$b_date = $_POST['booking_date'] ?? '';

if(!empty($p_name) && !empty($c_name) && !empty($b_date)) {
    $stmt = $conn->prepare("INSERT INTO bookings (patient_name, clinic_name, booking_date, status) VALUES (?, ?, ?, 'قيد الانتظار')");
    $stmt->bind_param("sss", $p_name, $c_name, $b_date);
    
    if($stmt->execute()) {
        echo json_encode(["success" => true]);
    } else {
        echo json_encode(["success" => false, "error" => $stmt->error]);
    }
    $stmt->close();
} else {
    echo json_encode(["success" => false, "error" => "بيانات ناقصة"]);
}
$conn->close();
?>
