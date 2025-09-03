<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Collect and sanitize inputs
    $name    = htmlspecialchars(trim($_POST['name'] ?? ''));
    $email   = htmlspecialchars(trim($_POST['email'] ?? ''));
    $phone   = htmlspecialchars(trim($_POST['phone'] ?? ''));
    $message = htmlspecialchars(trim($_POST['message'] ?? ''));

    // Recipients
    $to = "info@brunocustomsremodelingllc.com, hello@brunocustomsremodelingllc.com";

    // Subject
    $subject = "New Contact Form Submission from $name";

    // Email body
    $body = "
    You have received a new message from your website contact form:

    Name: $name
    Email: $email
    Phone: $phone
    Message: 
    $message
    ";

    // Headers
    $headers = "From: noreply@brunocustomsremodelingllc.com\r\n";
    $headers .= "Reply-To: $email\r\n";
    $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

    // Try to send
    if (mail($to, $subject, $body, $headers)) {
        $status = "success";
        $msg = "Thank you <strong>$name</strong>! Your message has been sent successfully. We’ll get back to you soon.";
    } else {
        $status = "error";
        $msg = "Oops! Something went wrong, and we couldn’t send your message. Please try again later.";
    }
} else {
    $status = "error";
    $msg = "Invalid request.";
}
?>

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <title>Contact Status</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
    body {
        margin: 0;
        padding: 0;
        font-family: Arial, sans-serif;
        background: #f3f4f6;
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100vh;
    }

    .modal {
        background: #fff;
        padding: 40px;
        max-width: 500px;
        width: 90%;
        text-align: center;
        box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
        animation: fadeIn 0.5s ease-in-out;
    }

    .modal.success {
        border-top: 6px solid #16a34a;
    }

    .modal.error {
        border-top: 6px solid #dc2626;
    }

    h1 {
        font-size: 24px;
        margin-bottom: 20px;
        color: #111827;
    }

    p {
        font-size: 16px;
        color: #374151;
        margin-bottom: 20px;
    }

    .redirect {
        font-size: 14px;
        color: #6b7280;
    }

    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(-20px);
        }

        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    </style>
    <script>
    setTimeout(() => {
        window.location.href = "https://brunocustomsremodelingllc.com"; // Change to your homepage/contact page
    }, 5000);
    </script>
</head>

<body>
    <div class="modal <?php echo $status; ?>">
        <h1><?php echo ($status === "success") ? "Message Sent ✅" : "Error ❌"; ?></h1>
        <p><?php echo $msg; ?></p>
        <p class="redirect">You will be redirected in 5 seconds...</p>
    </div>
</body>

</html>