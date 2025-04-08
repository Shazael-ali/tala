<?php

namespace app\tiers\website\api\controllers;

use app\components\inherits\rest\Controller;
use app\models\Menu;
use yii\helpers\ArrayHelper;
use yii\helpers\Inflector;

class DefaultController extends Controller {
    public function actionMenu($name)
    {
        return Menu::pick($name);
    }

    public function actionSearch($keyword)
    {
        $sql = <<<SQL
        SELECT `p`.`id` as `id`, `il`.`name` as `name`, JSON_UNQUOTE(JSON_EXTRACT(`i`.`attrs`, '$.image.url')) as `image`
        FROM {{%catalog_product}} as `p`
        INNER JOIN 
        {{%catalog_product_item}} as `pi` ON (`p`.`id` = `pi`.`product_id`)
        INNER JOIN 
        {{%catalog_item}} as `i` ON (`i`.`id` = `pi`.`item_id`)
        INNER JOIN 
        {{%catalog_item_local}} as `il` ON (`i`.`id` = `il`.`item_id`)
        WHERE  `p`.`active` = 1 AND `pi`.`primary` = 1 AND `il`.`language` = :lang
        AND (`il`.`name` like :keyword OR `il`.`description` like :keyword)
        limit 5
        SQL;

        $data = db()->createCommand($sql, [':lang' => language(), ':keyword' => "%$keyword%"])->queryAll();
        return array_values(ArrayHelper::map($data, 'id', fn($item) => [...$item, 'url' => urlManager('website')->createAbsoluteUrl(['/default/catalog-product', 'id' => $item['id'], 'name' => Inflector::slug($item['name'])])]));
    }
}
