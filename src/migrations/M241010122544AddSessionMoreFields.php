<?php

namespace app\migrations;

use app\components\inherits\db\Migration;

class M241010122544AddSessionMoreFields extends Migration
{
    public function safeUp()
    {
        $this->addColumn('session', 'identifier', $this->string()->unique()->after('id'));
        $this->addColumn('session', 'jwt', $this->string(300)->unique()->after('token'));

        $this->createRelations();

        return true;
    }

    public function safeDown()
    {
        echo "M241010122544AddSessionMoreFields cannot be reverted.\n";

        return false;
    }
}
