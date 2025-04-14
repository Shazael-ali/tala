<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->linked();
$setting->local()->field("location")->label("Location")->type("string");
$setting->col1()->field("image")->label("Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg", "image/svg+xml", "image/png"])->prop("aspect-ratio", 528 / 256)->prop("crop", true);
$setting->col1()->field("featured")->label('Featured Project')->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");

return $setting();
