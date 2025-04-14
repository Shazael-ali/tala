<?php

use app\lib\cms\Setting;

$setting = new Setting();

$social = $setting->category("social")->label("Social Media");
$social->field("phone")->type("string")->label("Phone Number")->defaultValue("");
$social->field("email")->type("string")->label("Email Address")->defaultValue("");
$social->field("address")->type("string")->label("Location Address")->defaultValue("");

$social->field("instagram")->label("Instagram")->icon("mdiInstagram")->defaultValue("#");
$social->field("linkedin")->label("LinkedIn")->icon("mdiLinkedin")->defaultValue("#");
$social->field("twitter")->label("Twitter")->icon("mdiTwitter")->defaultValue("#");

return $setting();
