<?php

namespace app\widgets;

use app\components\inherits\base\Widget;
use yii\web\View;

class Loader extends Widget
{

    public bool $once = false;

    protected bool $canLoad = false;

    public function init()
    {
        parent::init();
        $this->canLoad = $this->_canLoad();
        if ($this->canLoad) {
            $this->_loadCss();
        }
    }

    public function run()
    {
        if ($this->canLoad) {
            return $this->render("loader.twig");
        }
        return "";
    }

    private function _canLoad()
    {
        if ($this->once) {
            if (!request()->cookies->has("page-loader")) {
                response()->cookies->add(new \yii\web\Cookie([
                    'name' => 'page-loader',
                    'value' => 'loaded',
                    'expire' => 60 * 60 * 24 * 366 * 100,
                ]));
                return true;
            }
            return false;
        }
        return true;
    }

    private function _loadCss()
    {
        $js = <<< JS
        document.addEventListener("readystatechange", async (event) => {
            if (event.target.readyState === "complete") {
              document.querySelector(".page-loader")?.classList?.add("loaded");
            }
        });
        addEventListener("beforeunload",  () => {
            document.querySelector(".page-loader")?.classList?.remove("loaded");
            document.querySelector(".page-loader")?.classList?.add("open");
        });
        JS;

        $css = <<< CSS
            .loader-wrapper {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 9999;
                background-color: white;
                transition: 0.4s;
            }

            .loader-wrapper .loader {
                display: block;
                position: relative;
                left: 50%;
                top: 50%;
                transform: translate(-50%, -50%);
                width: 300px;
                height: 200px;
                z-index: 9999;
            }

            @media(max-width: 768px) {
              .loader-wrapper .loader img {
                width: 100%;
                height: 100%;
              }
            }

            .loader-wrapper .loader img {
                width: 100%;
                object-fit: contain;
                object-position: center;
            }



            .loader-wrapper .loader {
                animation: inline-animation 2s infinite;
            }

            .reload .loader-wrapper {
                display: initial;
                opacity: 1;
            }

            .loaded .loader-wrapper {
                pointer-events: none;
                opacity: 0;
            }

        CSS;


        $css = preg_replace('!/\*[^*]*\*+([^/][^*]*\*+)*/!', '', $css);
        // Remove spaces before and after selectors, braces, and colons
        $css = preg_replace('/\s*([{}|:;,])\s+/', '$1', $css);
        // Remove remaining spaces and line breaks
        $css = str_replace(array("\r\n", "\r", "\n", "\t", '  ', '    ', '    '), '', $css);

        $this->view->registerJs($js, View::POS_HEAD);
        $this->view->registerCss($css);
    }
}
