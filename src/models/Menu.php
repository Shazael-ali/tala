<?php

namespace app\models;

use app\components\AttrBehavior;
use Yii;

/**
 * This is the model class for table "{{%menu}}".
 *
 * @property int $id
 * @property string|null $name
 * @property int|null $backup
 * @property string|null $attrs
 * @property int $created_at
 * @property int $updated_at
 */
class Menu extends \app\components\inherits\db\ActiveRecord
{

    public function behaviors()
    {
        return [
            ...parent::behaviors(),
            ...[
                [
                    'class' => AttrBehavior::class,
                    'propertyName' => 'attrs',
                ]
            ]
        ];
    }

    /**
     * {@inheritdoc}
     */
    public static function tableName()
    {
        return '{{%menu}}';
    }

    /**
     * {@inheritdoc}
     */
    public function rules()
    {
        return [
            [['backup'], 'integer'],
            [['attrs'], 'string'],
            [['name'], 'string', 'max' => 255],
        ];
    }

    /**
     * {@inheritdoc}
     */
    public function attributeLabels()
    {
        return [
            'id' => 'ID',
            'name' => 'Name',
            'backup' => 'Backup',
            'attrs' => 'Attrs',
            'created_at' => 'Created At',
            'updated_at' => 'Updated At',
        ];
    }

    /**
     * {@inheritdoc}
     * @return \app\queries\MenuQuery the active query used by this AR class.
     */
    public static function find()
    {
        return new \app\queries\MenuQuery(get_called_class());
    }

    public static function pick(string $name)
    {
        $menu = static::find()->where(['name' => $name, 'backup' => 0])->one();
        if (!$menu) {
            $menu = new static();
            $menu->name = $name;
            $menu->backup = 0;
            $menu->save();
        }
        return $menu->attrs['menu'] ?? [];
    }

    public static function backup(self $original)
    {
        $menu = new static();
        $menu->name = $original->name;
        $menu->backup = 1;
        $menu->attrs = $original->attrs;
        return $menu->save();
    }

    public static function restore(self $original, self $backup)
    {
        $original->attrs = $backup->attrs;
        return $original->save();
    }

    public function fields()
    {
        $list = parent::fields();

        $list['createdAt'] = fn() => date('l d F Y H:i', $this->created_at);
        $list['updatedAt'] = fn() => date('l d F Y H:i', $this->updated_at);

        return $list;
    }
}
