<?php

namespace app\lib;

use yii\helpers\Inflector;
use yii\helpers\Json;
use yii\web\View;

class VueApp
{
    private static $initScriptDefined = false;

    protected function __construct(
        public string $name,
        public string $id,
        public ?string $tier = null,
        public array $params = [],
        public bool|string $loader = true
    ) {
    }

    static function initScript()
    {
        $initScript = <<<JS
        function _(n,i,p){
            document.addEventListener("readystatechange", async (event) => {
                if (['complete'].includes(event.target.readyState)) {
                    const listen = async () => {
                        if(Object.hasOwn(window,'codendot') && Object.hasOwn(window.codendot,'vueApps') && Object.hasOwn(window.codendot.vueApps, n)){
                            await window.codendot.vueApps[n](i, p)
                        }else{
                            setTimeout(async () => {
                                await listen();
                            }, 100)
                        }
                    };
                    await listen();
                }
            })
        }
        JS;
        script(minifyJs($initScript), View::POS_HEAD);
    }

    public function start()
    {
        $this->createScript();

        return $this->createVue();
    }

    protected function createScript()
    {
        if (!static::$initScriptDefined) {
            static::$initScriptDefined = true;
            static::initScript();
        }

        $name = strtolower(Inflector::id2camel($this->name, '-'));
        $id = $this->id;
        $params = [];
        if (!empty($this->params) && is_array($this->params)) {
            foreach ($this->params as $prop => $var) {
                $params[] = '' . $prop . ':' . Json::encode($var);
            }
        }
        $paramsJson = '{' . implode(',', $params) . '}';
        $initScript = <<<JS
            _('{$name}','{$id}',{$paramsJson});
        JS;
        script($initScript, View::POS_HEAD);
    }

    protected function createVue()
    {
        $id = $this->id ?? $this->name;
        appJsFile(strtolower(Inflector::id2camel($this->name, '-')));

        $loader = $this->loader;
        $loaderColor = 'white';
        if ($loader && !is_bool($loader)) {
            $loaderColor = $loader;
        }

        return div(
            $loader ? div(
                div(
                    span(
                        'Loading...',
                        [
                            'class' => 'visually-hidden',
                        ]
                    ),
                    [
                        'class' => 'spinner-border',
                        'role' => 'status',
                    ]
                ),
                [
                    'class' => ['text-center', 'vue-loader', "text-$loaderColor"],
                ]
            ) : '',
            [
                'id' => $id,
                'data' => [
                    'name' => $this->name,
                ],
            ]
        );
    }

    public static function create(string $name, string $id = null, string $tier = null, array $params = [], bool $loader = true)
    {
        if (!$id) {
            $id = $name;
        }
        $app = new static($name, $id, $tier, $params, $loader);
        return $app->start();
    }
}
