<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->linked();
$setting->local()->field("testimonialsAuthor")->label("testimonials Author ")->type("string");
return $setting();
