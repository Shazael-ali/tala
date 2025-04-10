<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->linked();
$setting->col1()->field("image")->label("Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg", "image/svg+xml", "image/png"])->prop("aspect-ratio", 140 / 140)->prop("crop", true);
return $setting();
