<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->linked();
$setting->local()->field("location")->label("Description")->type("string");
$setting->col1()->field("featured")->label('Featured Project')->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");

return $setting();
