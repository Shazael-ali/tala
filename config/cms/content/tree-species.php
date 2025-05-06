<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->linked();

$setting->col1()->field("images")->label("Gallery")->type("gallery")->prop("accept", ["image/jpg", "image/jpeg", "image/svg+xml", "image/png"])->prop("aspect-ratio", 282 / 256)->prop("crop", true);
return $setting();
