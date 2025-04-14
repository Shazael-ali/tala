<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->max(1);
$setting->local()->field("title")->label("Title Mission Vision Value")->type("string");

$Mvv = $setting->repeater("CorePrinciples");
$setting->local()->field("CorePrinciples")->label("CorePrinciples")->type("repeater")->defaultValue([])->prop("layout", [
    [
        $Mvv->field("image")->label("Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg","image/png", "image/svg+xml"])->prop("aspect-ratio", 212/ 201)->prop("crop", true)->toArray()
    ],
    [
        $Mvv->field("title")->label("Title")->type("string")->toArray()
    ],
    [
        $Mvv->field("description")->label("Description")->type('text')->prop('rows', 4)->toArray()
    ]
]);
$setting->local()->field("testimonialsTitle")->label("testimonials Title ")->type("string");
$setting->local()->field("testimonialsDetails")->label("testimonials Details ")->type('text')->prop('rows', 8);
$setting->local()->field("testimonialsAuthor")->label("testimonials Author ")->type("string");

$setting->local()->field("partnersTitle")->label("Partners Title ")->type("string");
$setting->local()->field("partnersDetails")->label("Partners Details ")->type('text')->prop('rows', 8);

$setting->col1()->field("section_one_gallery")->label("Gallery")->type("gallery")->prop("accept", ["image/jpg", "image/jpeg","image/svg+xml", "image/png"])->prop("aspect-ratio", 140 / 159)->prop("crop", true);

$setting->col1()->field("section_second_gallery")->label("Gallery")->type("gallery")->prop("accept", ["image/jpg", "image/jpeg", "image/svg+xml", "image/png"])->prop("aspect-ratio", 140 / 192)->prop("crop", true);

$setting->col1()->field("section_third_gallery")->label("Gallery")->type("gallery")->prop("accept", ["image/jpg", "image/jpeg", "image/svg+xml", "image/png"])->prop("aspect-ratio", 210/ 192)->prop("crop", true);

$setting->col1()->field("section_fourth_gallery")->label("Gallery")->type("gallery")->prop("accept", ["image/jpg", "image/jpeg","image/svg+xml", "image/png"])->prop("aspect-ratio", 140 / 224)->prop("crop", true);




return $setting();
