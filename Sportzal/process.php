<?php
/* ==========================================================
   process.php — серверна обробка форми (лабораторна 12)
   Третій рівень перевірки: HTML5 → JS → PHP.
   Запускати лише через локальний сервер (XAMPP): http://localhost/final-project/
   ========================================================== */

// Асоціативний масив: код теми → повна назва
$topics = [
    "trial"      => "Пробне тренування",
    "membership" => "Абонементи та ціни",
    "personal"   => "Персональні тренування",
    "group"      => "Групові заняття",
    "general"    => "Інше питання",
];

$contactMethods = [
    "email"     => "Електронна пошта",
    "phone"     => "Телефон",
    "messenger" => "Месенджер",
];

// Форматування номера: +380501234567 → +380 50 1234567
function formatPhone($phone)
{
    return substr($phone, 0, 4) . " " . substr($phone, 4, 2) . " " . substr($phone, 6);
}

// Безпечне зчитування текстового поля з $_POST
function field($key)
{
    return htmlspecialchars(trim($_POST[$key] ?? ""), ENT_QUOTES, "UTF-8");
}

$errors = [];
$isPost = ($_SERVER["REQUEST_METHOD"] === "POST");

if ($isPost) {
    $name    = field("name");
    $email   = field("email");
    $phone   = field("phone");
    $topic   = field("topic");
    $message = field("message");
    $method  = field("contact_method");
    $website = field("website");
    $people  = field("people");
    $birth   = field("birthdate");
    $interests = $_POST["interests"] ?? [];

    // mb_strlen — бо strlen рахує БАЙТИ, а кирилична літера займає 2 байти
    if (mb_strlen($name, "UTF-8") < 2) {
        $errors[] = "Ім'я закоротке: потрібно щонайменше 2 символи.";
    }
    if (strpos($email, "@") === false) {
        $errors[] = "Email має містити символ «@».";
    }
    if (!preg_match('/^\+380[0-9]{9}$/', $phone)) {
        $errors[] = "Невірний формат телефону. Приклад: +380501234567.";
    }
    if (!array_key_exists($topic, $topics)) {
        $errors[] = "Оберіть тему звернення зі списку.";
    }
    if (mb_strlen($message, "UTF-8") < 10) {
        $errors[] = "Повідомлення закоротке: потрібно щонайменше 10 символів.";
    }
    if (($_POST["agree"] ?? "") !== "yes") {
        $errors[] = "Потрібно погодитися з умовами користування.";
    }
}
?>
<!DOCTYPE html>
<html lang="uk">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title><?php echo ($isPost && !$errors) ? "Заявку на пробне отримано" : "Помилка у формі"; ?> — Спортзал «Атлант»</title>
  <meta name="description" content="Результат обробки форми запису на пробне тренування спортзалу «Атлант» на сервері.">
  <meta name="robots" content="noindex">
  <link rel="icon" href="favicon.ico" sizes="any">
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <main class="message-page">
<?php if (!$isPost): ?>
    <h1>Форму не надіслано</h1>
    <p>Ця сторінка приймає лише дані з форми запису на пробне тренування.</p>
    <p><a href="feedback.html">Перейти до форми</a></p>

<?php elseif ($errors): ?>
    <h1>Форму не прийнято</h1>
    <p>Сервер знайшов помилки:</p>
    <ul class="result-list result-list--error">
<?php foreach ($errors as $error): ?>
      <li><?php echo htmlspecialchars($error); ?></li>
<?php endforeach; ?>
    </ul>
    <p><a href="feedback.html">Повернутися до форми</a></p>

<?php else: ?>
    <h1>Дякуємо, <?php echo $name; ?>! Заявку на пробне отримано</h1>
    <ul class="result-list">
      <li><strong>Email:</strong> <?php echo $email; ?></li>
      <li><strong>Телефон:</strong> <?php echo formatPhone($phone); ?></li>
      <li><strong>Тема:</strong> <?php echo $topics[$topic]; ?></li>
      <li><strong>Спосіб зв'язку:</strong> <?php echo $contactMethods[$method] ?? "не вказано"; ?></li>
<?php if ($birth !== ""): ?>
      <li><strong>Дата народження:</strong> <?php echo $birth; ?></li>
<?php endif; ?>
<?php if ($people !== ""): ?>
      <li><strong>Кількість осіб:</strong> <?php echo $people; ?></li>
<?php endif; ?>
<?php if ($website !== ""): ?>
      <li><strong>Профіль у соцмережі:</strong> <?php echo $website; ?></li>
<?php endif; ?>
      <li><strong>Повідомлення:</strong> <?php echo nl2br($message); ?></li>
      <li><strong>Довжина повідомлення:</strong> <?php echo mb_strlen($message, "UTF-8"); ?> символів</li>
<?php if (!empty($_FILES["attachment"]["name"])): ?>
      <li><strong>Прикріплений файл:</strong> <?php echo htmlspecialchars($_FILES["attachment"]["name"]); ?> (<?php echo round($_FILES["attachment"]["size"] / 1024, 1); ?> КБ; у навчальному проєкті не зберігається)</li>
<?php endif; ?>
      <li><strong>Обрані додаткові опції:</strong>
<?php if ($interests): ?>
        <?php foreach ($interests as $interest) { echo htmlspecialchars($interest) . "<br>"; } ?>
<?php else: ?>
        нічого не обрано
<?php endif; ?>
      </li>
    </ul>
    <p><small>Відправлено: <?php echo date("d.m.Y H:i"); ?></small></p>
    <p><a href="feedback.html">Повернутися до форми</a> · <a href="index.html">На головну</a></p>
<?php endif; ?>
  </main>
</body>
</html>
