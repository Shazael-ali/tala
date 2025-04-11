<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->max(1);
$setting->local()->field("description")->label("Description")->type("string");
// $setting->local()->field('button')->label('Button')->type('string');
$setting->col1()->field("image")->label("Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg","image/svg+xml","image/png"])->prop("aspect-ratio", 871 / 692)->prop("crop", true);

$setting->local()->field("aboutTitle")->label("About Title")->type("string");
$setting->local()->field("aboutDetails")->label("About Description")->type("string")->type('text')->prop('rows', 8);

$setting->local()->field("projectTitle")->label("Project Title")->type("string");
$setting->local()->field("projectDetails")->label("Project Description")->type("string")->type('text')->prop('rows', 8);

$setting->col2()->field("projectCompleted")->label("Projects Completed (Counter)")->type("string");
$setting->local()->field("projectCompletedTitle")->label("Projects Completed")->type("string");
$setting->col2()->field("projectCompletedImage")->label("Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg", "image/svg+xml", "image/png"])->prop("aspect-ratio", 368 / 366)->prop("crop", true);

$setting->col2()->field("satisfied")->label("Satisfied Clients (Counter) ")->type("string");
$setting->local()->field("satisfiedTitle")->label("Satisfied Clients ")->type("string");
$setting->col2()->field("satisfiedImage")->label("Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg", "image/svg+xml", "image/png"])->prop("aspect-ratio", 318 / 498)->prop("crop", true);

$setting->col3()->field("planted")->label("Trees Planted (Counter)")->type("string");
$setting->local()->field("plantedTitle")->label("Trees Planted")->type("string");
$setting->col3()->field("plantedImage")->label("Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg", "image/svg+xml", "image/png"])->prop("aspect-ratio", 255 / 477)->prop("crop", true);


$setting->local()->field("resources")->label("Title resources")->type("string");

$setting->local()->field("featuredProjects")->label("Title featured Projects")->type("string");





return $setting();
