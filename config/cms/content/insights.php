<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->linked();
// $setting->col1()->field("image")->label("Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg", "image/svg+xml", "image/png"])->prop("aspect-ratio", 258 / 188)->prop("crop", true);

$setting->col1()->field("image")->label("inner Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg", "image/svg+xml", "image/png"])->prop("aspect-ratio", 1450 / 590)->prop("crop", true);

// $setting->local()->field('showMore')->label('Show More Blocks')->type('string');
 $setting->col2()->field('showMore')->label('Show More Blocks')->type('string');



return $setting();
