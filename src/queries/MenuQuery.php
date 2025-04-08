<?php

namespace app\queries;

/**
 * This is the ActiveQuery class for [[\app\models\Menu]].
 *
 * @see \app\models\Menu
 */

class MenuQuery extends \app\components\inherits\db\ActiveQuery
{
    /**
     * {@inheritdoc}
     * @return \app\models\Menu[]|array
     */
    public function all($db = null)
    {
        return parent::all($db);
    }

    /**
     * {@inheritdoc}
     * @return \app\models\Menu|array|null
     */
    public function one($db = null)
    {
        return parent::one($db);
    }


}
