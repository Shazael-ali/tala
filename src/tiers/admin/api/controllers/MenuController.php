<?php

namespace app\tiers\admin\api\controllers;

use app\components\inherits\rest\ActiveController;
use app\models\Menu;
use yii\base\DynamicModel;
use yii\data\ActiveDataFilter;

class MenuController extends ActiveController
{
    public $modelClass = Menu::class;

    public function actions()
    {
        $actions = parent::actions();
        $actions['index']['dataFilter'] = [
            'class' => ActiveDataFilter::class,
            'searchModel' => function () {
                return (new DynamicModel(['id' => null, 'name' => null, 'backup' => null, 'attrs' => null]))
                    ->addRule(['id', 'backup'], 'integer')
                    ->addRule(['name'], 'trim')
                    ->addRule(['name'], 'string');
            },
        ];
        return $actions;
    }

    public function actionBackup()
    {
        $name = post('name');
        $menu = Menu::find()->where(['name' => $name, 'backup' => 0])->one();
        if ($menu) {
            return Menu::backup($menu);
        }
        return false;
    }

    public function actionRestore()
    {
        $name = post('name');
        $id = post('id');
        $original = Menu::find()->where(['name' => $name, 'backup' => 0])->one();
        $backup = Menu::find()->where(['name' => $name, 'backup' => 1, 'id' => $id])->one();
        return Menu::restore($original, $backup);
    }

}
