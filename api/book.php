<?php
require_once __DIR__ . '/config.php';
require_once __DIR__ . '/vendor/autoload.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

setHeaders();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    respond(false, 'Method not allowed');
}

$raw  = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!$data) { http_response_code(400); respond(false, 'Invalid body'); }

$name     = clean($data['name']     ?? '');
$business = clean($data['business'] ?? '');
$email    = filter_var(trim($data['email'] ?? ''), FILTER_SANITIZE_EMAIL);
$phone    = clean($data['phone']    ?? '');
$message  = clean($data['message']  ?? '');

if (!$name || !$email || !$phone) {
    http_response_code(422);
    respond(false, 'Missing required fields');
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    respond(false, 'Invalid email');
}

$html = "
<div style='font-family:Arial,sans-serif;max-width:600px;margin:0 auto;'>
  <div style='background:#0B1D37;padding:24px 32px;border-radius:8px 8px 0 0;'>
    <h2 style='color:#C9A227;margin:0;font-size:20px;'>📅 New Strategy Session Booking</h2>
    <p style='color:rgba(255,255,255,0.6);margin:4px 0 0;font-size:13px;'>Jwils Strategy Consult</p>
  </div>
  <div style='background:#f9f9f9;padding:28px 32px;border:1px solid #e8e2d9;border-top:none;border-radius:0 0 8px 8px;'>
    <table style='width:100%;border-collapse:collapse;'>
      <tr><td style='padding:8px 0;color:#8a7d6e;font-size:13px;width:130px;font-weight:600;'>NAME</td><td style='padding:8px 0;color:#1a1208;font-size:14px;'>{$name}</td></tr>
      <tr><td style='padding:8px 0;color:#8a7d6e;font-size:13px;font-weight:600;'>BUSINESS</td><td style='padding:8px 0;color:#1a1208;font-size:14px;'>" . ($business ?: '—') . "</td></tr>
      <tr><td style='padding:8px 0;color:#8a7d6e;font-size:13px;font-weight:600;'>EMAIL</td><td style='padding:8px 0;color:#1a1208;font-size:14px;'><a href='mailto:{$email}' style='color:#6A0D25;'>{$email}</a></td></tr>
      <tr><td style='padding:8px 0;color:#8a7d6e;font-size:13px;font-weight:600;'>PHONE/WA</td><td style='padding:8px 0;color:#1a1208;font-size:14px;'><a href='https://wa.me/" . preg_replace('/[^0-9]/','',$phone) . "' style='color:#25D366;font-weight:600;'>{$phone}</a></td></tr>
    </table>
    " . ($message ? "<div style='margin-top:16px;padding:16px;background:#fff;border:1px solid #e8e2d9;border-radius:8px;'><p style='color:#8a7d6e;font-size:12px;font-weight:600;margin:0 0 8px;'>GOALS & NOTES</p><p style='color:#1a1208;font-size:14px;line-height:1.6;margin:0;'>" . nl2br($message) . "</p></div>" : '') . "
    <div style='margin-top:24px;padding:16px;background:#C9A227;border-radius:8px;text-align:center;'>
      <p style='color:#0B1D37;font-size:13px;font-weight:700;margin:0;'>ACTION REQUIRED — Confirm this booking within 24 hours</p>
    </div>
    <div style='margin-top:16px;display:flex;gap:10px;'>
      <a href='mailto:{$email}' style='display:inline-block;background:#6A0D25;color:#fff;padding:10px 20px;border-radius:6px;text-decoration:none;font-size:13px;font-weight:600;margin-right:10px;'>Email {$name}</a>
      <a href='https://wa.me/" . preg_replace('/[^0-9]/','',$phone) . "' style='display:inline-block;background:#25D366;color:#fff;padding:10px 20px;border-radius:6px;text-decoration:none;font-size:13px;font-weight:600;'>WhatsApp {$name}</a>
    </div>
  </div>
</div>
";

$autoReply = "
<div style='font-family:Arial,sans-serif;max-width:600px;margin:0 auto;'>
  <div style='background:#6A0D25;padding:24px 32px;border-radius:8px 8px 0 0;'>
    <h2 style='color:#fff;margin:0;'>Session Request Received, {$name}!</h2>
  </div>
  <div style='background:#f9f9f9;padding:28px 32px;border:1px solid #e8e2d9;border-top:none;border-radius:0 0 8px 8px;'>
    <p style='color:#4a3f32;font-size:14px;line-height:1.7;'>Thank you for booking a strategy session with <strong>Jwils Strategy Consult</strong>. We'll confirm your session and reach out within <strong>24 hours</strong> via email or WhatsApp.</p>
    <div style='background:#0B1D37;border-radius:8px;padding:20px 24px;margin:20px 0;'>
      <p style='color:#C9A227;font-size:13px;font-weight:700;margin:0 0 8px;text-transform:uppercase;letter-spacing:0.08em;'>Your Session Includes</p>
      <ul style='color:rgba(255,255,255,0.8);font-size:13px;line-height:1.9;margin:0;padding-left:20px;'>
        <li>Full business &amp; marketing audit</li>
        <li>Custom marketing strategy</li>
        <li>Actionable growth recommendations</li>
        <li>Live Q&amp;A with our strategist</li>
      </ul>
    </div>
    <p style='color:#4a3f32;font-size:14px;'>For immediate assistance, WhatsApp us at <a href='https://wa.me/233500860750' style='color:#6A0D25;font-weight:600;'>+233 500 860 750</a>.</p>
    <a href='https://jwilsstrategy.com' style='display:inline-block;background:#6A0D25;color:#fff;padding:10px 24px;border-radius:6px;text-decoration:none;font-size:13px;font-weight:600;margin-top:8px;'>Visit Our Website</a>
  </div>
  <p style='text-align:center;color:#ccc;font-size:11px;margin-top:16px;'>© " . date('Y') . " Jwils Strategy Consult · Accra, Ghana</p>
</div>
";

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

    // Notify Jwils
    $mail->setFrom(MAIL_FROM, MAIL_FROM_NAME);
    $mail->addReplyTo($email, $name);
    $mail->addAddress(MAIL_TO, MAIL_TO_NAME);
    $mail->isHTML(true);
    $mail->Subject = "🗓 New Strategy Session Request from {$name}";
    $mail->Body    = $html;
    $mail->AltBody = "Booking: {$name} | {$email} | {$phone} | {$business}";
    $mail->send();

    // Auto-reply to client
    $mail->clearAddresses();
    $mail->clearReplyTos();
    $mail->addAddress($email, $name);
    $mail->Subject = 'Your Strategy Session Request — Jwils Strategy Consult';
    $mail->Body    = $autoReply;
    $mail->AltBody = "Hi {$name}, we've received your strategy session request and will confirm within 24 hours.";
    $mail->send();

    respond(true, 'Booking request sent');

} catch (Exception $e) {
    error_log('PHPMailer Error (book): ' . $e->getMessage());
    http_response_code(500);
    respond(false, 'Mail error. Please try again.');
}
