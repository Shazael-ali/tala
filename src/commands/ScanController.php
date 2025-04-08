<?php

namespace app\commands;

use yii\console\Controller;
use yii\helpers\Inflector;
use yii\helpers\Json;

class ScanController extends Controller
{

    public function actionDb()
    {
        $list = db()->schema->getTableSchemas();

        foreach ($list as $table) {
            $tableName = $table->fullName;

            $columns = $table->columns;
            $fields = [];
            foreach ($columns as $column) {
                [$enum, $enumFile] = $this->createEnum($tableName, $column->name, $column->dbType);
                $fields[] = [
                    'name' => $column->name,
                    'type' => $column->type,
                    'dbType' => $column->dbType,
                    'enum' => $enum,
                    'enumFile' => $enumFile,
                ];
            }
            $this->createType($tableName, $fields);
        }
    }

    protected function getClassName(string $dbName, string $separator = '_')
    {
        return Inflector::id2camel($dbName, $separator);
    }

    protected function createType(string $tableName, array $fields)
    {
        $typeName = $this->getClassName($tableName);
        $fileName = str_replace("_", "-", $tableName) . ".ts";

        $code = [];
        $hasEnum = false;
        foreach ($fields as $field) {
            /**
             * @var string $name
             * @var string $type
             * @var string $dbType
             * @var string $enum
             * @var string $enumFile
             */
            extract($field);
            if ($enum) {
                $code[] = "import type { $enum } from \"$enumFile\";";
                $hasEnum = true;
            }
        };
        if ($hasEnum) {
            $code[] = "";
        }
        $lines = [];
        $max = 0;
        $generic = [];
        foreach ($fields as $field) {
            /**
             * @var string $name
             * @var string $type
             * @var string $dbType
             * @var string $enum
             * @var string $enumFile
             */
            extract($field);
            $t = $enum ?? $type;
            if ($name === "attrs") {
                $t = "A";
                $generic[] = 'A = any';
            } else if ($t === "tinyint") {
                $t = "0 | 1";
            } else if (in_array($t, ["integer", "float", "double", "decimal"])) {
                $t = "number";
            } else if (in_array($t, ["binary"])) {
                $t = "any";
            } else if (in_array($t, ["datetime", "date", "text"])) {
                $t = "string";
            }
            // $code[] = "  $name?: $t; // $dbType";
            $c = "  $name?: $t;";
            $l = strlen($c);
            if ($l > $max) {
                $max = $l;
            }
            $lines[] = [
                'line' => $c,
                'comment' => $dbType,
            ];
            if ($enum) {
                $label = Inflector::variablize("$name\_name");
                // $code[] = "  $label?: string; // Display $name";
                $c = "  $label?: string;";
                $l = strlen($c);
                if ($l > $max) {
                    $max = $l;
                }
                $lines[] = [
                    'line' => $c,
                    'comment' => "Display $name",
                ];
            }
        }
        $code[] = "export type $typeName" . (count($generic) > 0 ? '<' . implode(', ', $generic) . '>' : '') . " = {";
        foreach ($lines as $item) {
            /**
             * @var string $line
             * @var string $comment
             */
            extract($item);
            $code[] = str_pad($line, $max, " ", STR_PAD_RIGHT) . str_repeat(" ", 5) . "// $comment";
        }
        $code[] = "}\n";
        $code = implode("\n", $code);
        echo "\n\n$fileName\n$code\n\n";

        $destination = "@resources/js/types/db/models";

        file_put_contents(alias("$destination/$fileName"), $code);
    }

    protected function createEnum(string $tableName, string $columnName, string $dbType)
    {
        if (str_starts_with($dbType, 'enum(')) {
            $list = Json::decode('[' . str_replace("'", '"', explode(')', substr($dbType, 5))[0]) . ']');

            $typeName = $this->getClassName($tableName . '_' . $columnName);
            $fileName = str_replace("_", "-", $tableName . '_' . $columnName);

            $code = [];
            $code[] = "export enum $typeName {";
            foreach ($list as $value) {
                $property = strtoupper($value);
                $code[] = "  $property = \"$value\",";
            }
            $code[] = "}\n";
            $code = implode("\n", $code);
            // echo "\n\n$fileName.ts\$code\n\n";

            $destination = "@resources/js/types/db/enums";

            file_put_contents(alias("$destination/$fileName.ts"), $code);

            return [$typeName, "@/types/db/enums/$fileName"];
        }

        return null;
    }
}
