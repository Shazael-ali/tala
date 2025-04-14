<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->max(1);

$setting->local()->field("partnersTitle")->label("testimonials Title ")->type("string");
$setting->local()->field("partnersDetails")->label("testimonials Details ")->type('text')->prop('rows', 8);

return $setting();
