<?php

namespace app\migrations;

use app\components\inherits\db\Migration;

class M241226084354AddMenuTable extends Migration
{
    public function safeUp()
    {
        $this->createTable('menu', [
            'id' => $this->primaryKey(),
            'name' => $this->string(),
            'backup' => $this->boolean()->defaultValue(0),
            'attrs' => $this->json(),
        ]);

        $this->createRelations();

        return true;
    }

    public function safeDown()
    {
        echo "M241226084354AddMenuTable cannot be reverted.\n";

        return false;
    }
}
