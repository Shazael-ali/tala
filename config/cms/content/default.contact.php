<?php

use app\lib\cms\ContentType;

$content = new ContentType;
$content->max(1);
$content->local()->field('Title')->label('Title')->type('string');
$content->col1()->field('location')->label('Location (remember : "number , number")')->type('string');
return $content();
