<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'vendor/autoload.php';
include 'db_connect.php';

// Collect form inputs safely
$incident_type = $_POST['incident_type'] ?? '';
$location      = $_POST['location'] ?? '';
$description   = $_POST['description'] ?? '';
$date          = $_POST['date'] ?? '';

// Save into database
$sql = "INSERT INTO reports (incident_type, location, description, date) 
        VALUES (?, ?, ?, ?)";
$stmt = $conn->prepare($sql);

// ✅ Check if prepare() failed
if ($stmt === false) {
    die("SQL prepare failed: " . $conn->error);
}

// Bind parameters
$stmt->bind_param("ssss", $incident_type, $location, $description, $date);

// Execute query
if ($stmt->execute()) {
    echo "✅ Report submitted successfully.<br>";

    // Send email notification
    $mail = new PHPMailer(true);
    try {
        $mail->isSMTP();
        $mail->Host       = 'smtp.gmail.com';
        $mail->SMTPAuth   = true;
        $mail->Username   = 'safevoice35@gmail.com';
        $mail->Password   = 'iennrliaytjncixp';
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port       = 587;

        $mail->setFrom('safevoice35@gmail.com', 'SafeVoice');
        $mail->addAddress('jeronof35@gmail.com'); // test email

        $mail->isHTML(true);
        $mail->Subject = "New GBV Report Submitted";
        $mail->Body    = "
            <h3>New Report Submitted</h3>
            <p><b>Incident Type:</b> {$incident_type}</p>
            <p><b>Location:</b> {$location}</p>
            <p><b>Description:</b> {$description}</p>
            <p><b>Date:</b> {$date}</p>
        ";

        $mail->send();
        echo "📩 Email notification sent successfully!";
    } catch (Exception $e) {
        echo "⚠️ Report saved but email could not be sent. Error: {$mail->ErrorInfo}";
    }
} else {
    echo "❌ Error saving report: " . $stmt->error;
}

$stmt->close();
$conn->close();
?>