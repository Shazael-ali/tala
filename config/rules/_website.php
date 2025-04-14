<?php

return [
    [
        "route" => "/default/content",
        "pattern" => "about-us",
        "defaults" => [
            "id" => "cms.contents.default.about",
        ],
    ],
    'Contents/<id:.+>' => '/default/content',
];
