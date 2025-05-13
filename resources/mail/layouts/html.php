<?php

use yii\helpers\Html;

/* @var $this \yii\web\View view component instance */
/* @var $message \yii\mail\MessageInterface the message being composed */
/* @var $content string main view render result */
?>
<?php $this->beginPage() ?>
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">

<head>
    <meta http-equiv="Content-Type" content="text/html; charset=<?= app()->charset ?>" />
    <?php $this->head() ?>
</head>

<body>
    <div style='width:100%; padding:20px '>

        <?php $this->beginBody() ?>
        <?= $content ?>
        <?php $this->endBody() ?>
    </div>



</body>
<footer style="text-align: center; margin-top: 20px; color: #666;">
    <p>&copy; All rights reserved, by tala <?= date('Y') ?></p>
    <div style='margin: auto;'>
        <img src="public/images/logo.svg" alt="">
    </div>
</footer>

</html>
<?php $this->endPage() ?>
