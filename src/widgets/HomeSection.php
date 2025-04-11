<?php

namespace app\widgets;

use app\components\inherits\base\Widget;
use app\models\Content;
use app\enums\ContentStatus;



class HomeSection extends Widget
{


    public function run()
    {

        $content = Content::find()->where(['type' => 'default.home', 'status' => ContentStatus::ACTIVE->value])->one();
        $resources = Content::find()->where(['type'=> 'resources','status'=>ContentStatus::ACTIVE->value])->all();
        $projects = Content::find()->where(['type'=>'project', 'status' => ContentStatus::ACTIVE->value])->limit(3)->all();

        if ($content) {
            return $this->render("home-page.twig", ['content' => $content,'resources'=> array_map(fn($resources) => $resources->toArray([], ['local']), $resources) , 'projects'=> $projects]);
        }
    }
}
