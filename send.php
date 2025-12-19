<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $name = htmlspecialchars($_POST['name']);
    $phone = htmlspecialchars($_POST['phone']);
    $email = htmlspecialchars($_POST['email']);
    $class = htmlspecialchars($_POST['class']);
    $language = htmlspecialchars($_POST['language']);
    

    $to = "alanschool2025@gmail.com";   // сюда отправляем письмо
    $subject = "Новая заявка с сайта";
    
    $message = "
    Имя: $name
    Телефон: $phone
    Email: $email
    Класс: $class
    Язык обучения: $language
    ";

    $headers = "From: website@yourdomain.com\r\n";
    $headers .= "Reply-To: $email\r\n";

    mail($to, $subject, $message, $headers);

    echo "Заявка успешно отправлена!";
}
?>
