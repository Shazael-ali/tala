<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->max(1);
$setting->col1()->field("sub_title")->label("Sub Title")->type("string");

return $setting();
