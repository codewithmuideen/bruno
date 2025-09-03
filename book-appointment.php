<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Collect form data safely
    $name    = htmlspecialchars($_POST['name'] ?? '');
    $first   = htmlspecialchars($_POST['first'] ?? '');
    $last    = htmlspecialchars($_POST['last'] ?? '');
    $email   = htmlspecialchars($_POST['email'] ?? '');
    $phone   = htmlspecialchars($_POST['phone'] ?? '');
    $message = htmlspecialchars($_POST['message'] ?? '');
    $terms   = isset($_POST['terms']) ? "Accepted" : "Not Accepted";

    // Email content
    $subject = "New Booking Appointment Request";
    $body = "
        <h2>Booking Appointment Details</h2>
        <p><strong>Name:</strong> $name</p>
        <p><strong>First:</strong> $first</p>
        <p><strong>Last:</strong> $last</p>
        <p><strong>Email:</strong> $email</p>
        <p><strong>Phone:</strong> $phone</p>
        <p><strong>Message:</strong> $message</p>
        <p><strong>Terms & Conditions:</strong> $terms</p>
    ";

    $headers  = "MIME-Version: 1.0" . "\r\n";
    $headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
    $headers .= "From: noreply@brunocustomsremodelingllc.com\r\n";

    // Send to multiple recipients
    $recipients = "info@brunocustomsremodelingllc.com, hello@brunocustomsremodelingllc.com";
    mail($recipients, $subject, $body, $headers);
}
?>

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta http-equiv="refresh" content="5;url=https://brunocustomsremodelingllc.com">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Booking Submitted</title>
    <style>
    body {
        font-family: Arial, sans-serif;
        background: rgba(0, 0, 0, 0.85);
        color: #333;
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: 100vh;
        margin: 0;
    }

    .modal {
        background: #fff;
        border-radius: 12px;
        padding: 40px;
        max-width: 500px;
        text-align: center;
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
        animation: fadeIn 0.6s ease-in-out;
    }

    .modal h1 {
        color: #28a745;
        margin-bottom: 15px;
        font-size: 28px;
    }

    .modal p {
        color: #555;
        font-size: 16px;
        margin-bottom: 10px;
    }

    .modal small {
        display: block;
        margin-top: 15px;
        color: #999;
    }

    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: scale(0.9);
        }

        to {
            opacity: 1;
            transform: scale(1);
        }
    }
    </style>
</head>

<body>
    <div class="modal">
        <h1>✅ Thank You!</h1>
        <p>Your booking appointment request has been submitted successfully.</p>
        <p>You will be redirected to our homepage in <strong>5 seconds</strong>.</p>
        <small>If not, <a href="https://brunocustomsremodelingllc.com">click here</a>.</small>
    </div>
</body>

</html>