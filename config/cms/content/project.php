<?php

use app\enums\ContentStatus;
use app\lib\cms\ContentType;
use app\models\Content;

$setting = new ContentType();

$setting->linked();
$setting->local()->field("location")->label("Location")->type("string");
$setting->col1()->field("image")->label("Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg", "image/svg+xml", "image/png"])->prop("aspect-ratio", 528 / 256)->prop("crop", true);
$setting->col1()->field("featured")->label('Featured Project')->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");
// $setting->col1()->field("innerImage")->label("Inner Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg", "image/svg+xml", "image/png"])->prop("aspect-ratio", 476 / 460)->prop("crop", true);

$setting->col3()->field('status')->label("Statuts")->type("select")->prop('options', array(
    ['value' => '0', 'label' => 'Under development'],
    ['value' => '1', 'label' => 'Pending'],
    ['value' => '2', 'label' => 'Completed']
));

return $setting();
