<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->linked();

$setting->col1()->field("images")->label("Gallery")->type("gallery")->prop("accept", ["image/jpg", "image/jpeg", "image/svg+xml", "image/png"])->prop("aspect-ratio", 282 / 256)->prop("crop", true);
$setting->local()->field("location")->label("Location")->type("string");
$setting->local()->field("fromTitle")->label("Title Form")->type("string");
$setting->local()->field("formDetails")->label("Description Form")->type("text")->prop("rows", 5);
return $setting();
