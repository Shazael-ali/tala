<?php

namespace app\widgets;

use app\components\inherits\base\Widget;
use app\models\Content;
use app\enums\ContentStatus;



class HomeSection extends Widget
{


    public function run()
    {
        //  $contents = Content::find()->where(['type' => 'default.home', 'status' => ContentStatus::ACTIVE->value])->all();
        // if ($contents) {
        //    return $this->render("home-page.twig",['contents'=>array_map(fn($content) => $content->toArray([],['local']),$contents)]);
        // }

        $content = Content::find()->where(['type' => 'default.home', 'status' => ContentStatus::ACTIVE->value])->one();

        if ($content) {
            return $this->render("home-page.twig", ['content' => $content]);
        }
    }
}
