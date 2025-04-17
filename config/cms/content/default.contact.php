<?php

use app\lib\cms\ContentType;

$content = new ContentType;
$content->max(1);
$content->local()->field('Title')->label('Title')->type('string');
return $content();
