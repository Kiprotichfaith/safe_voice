<?php
$servername = "localhost";
$username   = "root";
$password   = "";  // default XAMPP MySQL has no password
$dbname     = "safevoice_db";

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Database connection failed: " . $conn->connect_error);
}
?>
