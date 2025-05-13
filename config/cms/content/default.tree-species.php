<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->max(1);
$setting->local()->field("title")->label("Title")->type("string");




return $setting();
