<?php
require_once __DIR__ . '/config.php';
require_once __DIR__ . '/vendor/autoload.php'; // PHPMailer via Composer

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\SMTP;
use PHPMailer\PHPMailer\Exception;

setHeaders();

// ── Only accept POST ─────────────────────────────────────────────
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    respond(false, 'Method not allowed');
}

// ── Parse JSON body ──────────────────────────────────────────────
$raw  = file_get_contents('php://input');
$data = json_decode($raw, true);

if (!$data) {
    http_response_code(400);
    respond(false, 'Invalid request body');
}

// ── Sanitise fields ──────────────────────────────────────────────
$name     = clean($data['name']     ?? '');
$business = clean($data['business'] ?? '');
$email    = filter_var(trim($data['email'] ?? ''), FILTER_SANITIZE_EMAIL);
$phone    = clean($data['phone']    ?? '');
$service  = clean($data['service']  ?? '');
$message  = clean($data['message']  ?? '');

// ── Validate required fields ─────────────────────────────────────
if (!$name || !$email || !$message) {
    http_response_code(422);
    respond(false, 'Missing required fields');
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    respond(false, 'Invalid email address');
}

// ── Build email HTML ─────────────────────────────────────────────
$html = "
<div style='font-family:Arial,sans-serif;max-width:600px;margin:0 auto;'>
  <div style='background:#6A0D25;padding:24px 32px;border-radius:8px 8px 0 0;'>
    <h2 style='color:#fff;margin:0;font-size:20px;'>New Contact Form Submission</h2>
    <p style='color:rgba(255,255,255,0.7);margin:4px 0 0;font-size:13px;'>Jwils Strategy Consult Website</p>
  </div>
  <div style='background:#f9f9f9;padding:28px 32px;border:1px solid #e8e2d9;border-top:none;border-radius:0 0 8px 8px;'>
    <table style='width:100%;border-collapse:collapse;'>
      <tr><td style='padding:8px 0;color:#8a7d6e;font-size:13px;width:130px;font-weight:600;'>NAME</td><td style='padding:8px 0;color:#1a1208;font-size:14px;'>{$name}</td></tr>
      <tr><td style='padding:8px 0;color:#8a7d6e;font-size:13px;font-weight:600;'>BUSINESS</td><td style='padding:8px 0;color:#1a1208;font-size:14px;'>" . ($business ?: '—') . "</td></tr>
      <tr><td style='padding:8px 0;color:#8a7d6e;font-size:13px;font-weight:600;'>EMAIL</td><td style='padding:8px 0;color:#1a1208;font-size:14px;'><a href='mailto:{$email}' style='color:#6A0D25;'>{$email}</a></td></tr>
      <tr><td style='padding:8px 0;color:#8a7d6e;font-size:13px;font-weight:600;'>PHONE</td><td style='padding:8px 0;color:#1a1208;font-size:14px;'>" . ($phone ?: '—') . "</td></tr>
      <tr><td style='padding:8px 0;color:#8a7d6e;font-size:13px;font-weight:600;'>SERVICE</td><td style='padding:8px 0;color:#1a1208;font-size:14px;'>" . ($service ?: '—') . "</td></tr>
    </table>
    <div style='margin-top:16px;padding:16px;background:#fff;border:1px solid #e8e2d9;border-radius:8px;'>
      <p style='color:#8a7d6e;font-size:12px;font-weight:600;margin:0 0 8px;'>MESSAGE</p>
      <p style='color:#1a1208;font-size:14px;line-height:1.6;margin:0;'>" . nl2br($message) . "</p>
    </div>
    <div style='margin-top:24px;padding-top:16px;border-top:1px solid #e8e2d9;'>
      <a href='mailto:{$email}' style='display:inline-block;background:#6A0D25;color:#fff;padding:10px 20px;border-radius:6px;text-decoration:none;font-size:13px;font-weight:600;'>Reply to {$name}</a>
    </div>
  </div>
  <p style='text-align:center;color:#ccc;font-size:11px;margin-top:16px;'>Jwils Strategy Consult — jwilsstrategy.com</p>
</div>
";

// ── Auto-reply to sender ──────────────────────────────────────────
$autoReplyHtml = "
<div style='font-family:Arial,sans-serif;max-width:600px;margin:0 auto;'>
  <div style='background:#6A0D25;padding:24px 32px;border-radius:8px 8px 0 0;'>
    <img src='https://jwilsstrategy.com/images/jwils-logo.png' alt='Jwils Strategy Consult' style='height:48px;margin-bottom:12px;' />
    <h2 style='color:#fff;margin:0;font-size:20px;'>Thank you, {$name}!</h2>
  </div>
  <div style='background:#f9f9f9;padding:28px 32px;border:1px solid #e8e2d9;border-top:none;border-radius:0 0 8px 8px;'>
    <p style='color:#4a3f32;font-size:14px;line-height:1.7;'>We've received your message and will get back to you within <strong>24 hours</strong>.</p>
    <p style='color:#4a3f32;font-size:14px;line-height:1.7;'>In the meantime, feel free to reach us on <a href='https://wa.me/233500860750' style='color:#6A0D25;font-weight:600;'>WhatsApp</a> if you need an immediate response.</p>
    <div style='margin:24px 0;padding:16px;background:#fff;border-left:4px solid #C9A227;border-radius:0 8px 8px 0;'>
      <p style='margin:0;color:#8a7d6e;font-size:13px;font-style:italic;'>&ldquo;Building brands, shaping futures.&rdquo;</p>
    </div>
    <a href='https://jwilsstrategy.com' style='display:inline-block;background:#0B1D37;color:#fff;padding:10px 20px;border-radius:6px;text-decoration:none;font-size:13px;font-weight:600;'>Visit Our Website</a>
  </div>
  <p style='text-align:center;color:#ccc;font-size:11px;margin-top:16px;'>© " . date('Y') . " Jwils Strategy Consult · Accra, Ghana</p>
</div>
";

// ── Send with PHPMailer ──────────────────────────────────────────
try {
    $mail = new PHPMailer(true);
    $mail->isSMTP();
    $mail->Host       = MAIL_HOST;
    $mail->SMTPAuth   = true;
    $mail->Username   = MAIL_USERNAME;
    $mail->Password   = MAIL_PASSWORD;
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = MAIL_PORT;
    $mail->CharSet    = 'UTF-8';

    // ── Main notification email to Jwils ──────────────────────────
    $mail->setFrom(MAIL_FROM, MAIL_FROM_NAME);
    $mail->addReplyTo($email, $name);
    $mail->addAddress(MAIL_TO, MAIL_TO_NAME);
    $mail->isHTML(true);
    $mail->Subject = "New Enquiry from {$name} — Jwils Strategy Website";
    $mail->Body    = $html;
    $mail->AltBody = "Name: {$name}\nBusiness: {$business}\nEmail: {$email}\nPhone: {$phone}\nService: {$service}\n\nMessage:\n{$message}";
    $mail->send();

    // ── Auto-reply to the sender ───────────────────────────────────
    $mail->clearAddresses();
    $mail->clearReplyTos();
    $mail->addAddress($email, $name);
    $mail->Subject = 'We received your message — Jwils Strategy Consult';
    $mail->Body    = $autoReplyHtml;
    $mail->AltBody = "Hi {$name}, thank you for contacting Jwils Strategy Consult. We'll get back to you within 24 hours.";
    $mail->send();

    respond(true, 'Message sent successfully');

} catch (Exception $e) {
    error_log('PHPMailer Error (contact): ' . $e->getMessage());
    http_response_code(500);
    respond(false, 'Mail error. Please try again.');
}
