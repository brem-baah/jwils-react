<?php
// ─────────────────────────────────────────────────────────────────
// JWILS STRATEGY CONSULT — MAILER CONFIGURATION
// ─────────────────────────────────────────────────────────────────
// Install PHPMailer via Composer:
//   composer require phpmailer/phpmailer
// Then set your SMTP credentials below.
// ─────────────────────────────────────────────────────────────────

define('MAIL_HOST',       'smtp.gmail.com');       // Your SMTP host
define('MAIL_PORT',       587);                    // 587 for TLS, 465 for SSL
define('MAIL_USERNAME',   'your@gmail.com');       // Your email address
define('MAIL_PASSWORD',   'your_app_password');    // Gmail App Password (not your regular password)
define('MAIL_FROM',       'your@gmail.com');       // From address
define('MAIL_FROM_NAME',  'Jwils Strategy Consult');
define('MAIL_TO',         'info@jwilsstrategy.com'); // Where to receive enquiries
define('MAIL_TO_NAME',    'Jwils Strategy Consult');
define('ALLOWED_ORIGIN',  'https://jwilsstrategy.com'); // Your live domain

// ─────────────────────────────────────────────────────────────────
// CORS + JSON headers — called by each endpoint
// ─────────────────────────────────────────────────────────────────
function setHeaders() {
    $origin = isset($_SERVER['HTTP_ORIGIN']) ? $_SERVER['HTTP_ORIGIN'] : '';

    // Allow localhost in dev, live domain in production
    $allowed = [ALLOWED_ORIGIN, 'http://localhost:5173', 'http://localhost:3000'];
    if (in_array($origin, $allowed)) {
        header("Access-Control-Allow-Origin: $origin");
    }

    header('Access-Control-Allow-Methods: POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type');
    header('Content-Type: application/json; charset=UTF-8');

    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        http_response_code(204);
        exit;
    }
}

// ─────────────────────────────────────────────────────────────────
// Helper — sanitise input
// ─────────────────────────────────────────────────────────────────
function clean($str) {
    return htmlspecialchars(strip_tags(trim($str)), ENT_QUOTES, 'UTF-8');
}

// ─────────────────────────────────────────────────────────────────
// Helper — send JSON response
// ─────────────────────────────────────────────────────────────────
function respond($success, $message = '') {
    echo json_encode(['success' => $success, 'message' => $message]);
    exit;
}
