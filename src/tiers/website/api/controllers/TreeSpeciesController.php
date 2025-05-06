<?php

namespace app\tiers\website\api\controllers;
use app\components\inherits\rest\Controller;
use app\enums\ContentStatus;
use app\models\Category;
use app\models\Content;
use Exception;
use yii\data\ActiveDataProvider;
use yii\db\Expression;
use yii\helpers\ArrayHelper;

class TreeSpeciesController extends Controller
{
    public function actionGetAllCategories(){

        $contents = Category::find()->where(['type' => 'tree-species', 'status' => ContentStatus::ACTIVE->value])
            ->all();
        if($contents){
            return ArrayHelper::map($contents, 'id', function (Category $row) {
                return $row->toArray([], ['locals']);
            });
        }

    }
    public function actionGetTrees(){

        $csid = \get('csid');
        $keyword = \get('keyword');

        $joins = [
            'locals local',
            'categories category' => function ($query) {
                $query->innerJoinWith('locals categoriesLocal');
            }
        ];

        $query = Content::find()->alias('content')->where(['content.type' => 'tree-species', 'content.status' => ContentStatus::ACTIVE->value])
            ->orderBy(['position' => SORT_DESC])
            ->groupBy(['content.id']);

        // if ($csid) {
        //     try {
        //         $query->andWhere($this->combitationFilter($csid, $query));
        //     } catch (\Exception $e) {
        //         throw new Exception('Invalid category filter format :' . $e->getMessage());
        //     }
        // }
        // if ($keyword) {
        //     $query->andWhere(new Expression('local.title like :keyword OR local.excerpt like :keyword OR local.plain_text like :keyword OR json_EXTRACT(json_unquote(local.attrs), \'$.model\') like :keyword OR categoriesLocal.title like :keyword', [':keyword' => "%$keyword%"]));
        // }
        $query->innerJoinWith($joins, true);
        \addLog('filterSql', sql($query));
        return \createObject([
            'class' => ActiveDataProvider::class,
            'query' => $query,
        ]);
    }
}
