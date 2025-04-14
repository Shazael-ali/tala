<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->linked();
$setting->col1()->field("image")->label("Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg", "image/svg+xml", "image/png"])->prop("aspect-ratio", 188 / 188)->prop("crop", true);

return $setting();
