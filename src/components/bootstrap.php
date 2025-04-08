<?php

namespace app\components;

use yii\base\BootstrapInterface;

class bootstrap implements BootstrapInterface
{
    public function bootstrap($app)
    {
        if (tier()->target === "web") {
            $app->on('beforeAction', function ($event) {
                controller()->layout = '@resources/tiers/' . tier()->id . '/layouts/main.twig';
                controller()->viewPath = '@resources/tiers/' . tier()->id . '/' . controller()->id . '/';
            });

            $app->response->on('beforeSend', function ($event) {
                /**
                 * @var \yii\web\Response $sender 
                 */
                $sender = $event->sender;
                if ($sender->data) {
                    $sender->data = trim(preg_replace('/\s+/', ' ', $sender->data));
                }
            });
        }

        if (tier()->target === 'api') {
            $app->on('beforeAction', function ($event) use ($app) {
                if (request()->headers->has('x-language')) {
                    $app->language = request()->headers->get('x-language');
                }
            });
            register_shutdown_function(function () {
                if (connection_aborted()) {
                    error("Connection Aborted");
                }
                if (!is_null($e = error_get_last())) {
                    error("Php Shutdown", json_encode($e));
                }
            });
        }
    }
}
