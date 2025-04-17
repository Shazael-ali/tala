<?php

use app\lib\cms\ContentType;

$content = new ContentType;
$content->max(1);

$content->local()->field('subTitle')->type('string');



return $content();
