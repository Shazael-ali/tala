<?php

use app\lib\core\Tier;
use yii\helpers\Url;

return function (Tier $tier) {
    $extra = [
        'links' => [],
    ];
    if ($tier->id === "admin") {
        $extra['cms'] = (require __DIR__ . '/_cms.php')();
        $extra['settings'] = require __DIR__ . '/settings/settings.php';
        $extra['menuDepth'] = param('menu.depth');
    }
    $messagesFile = alias("@resources/messages/" . language() . "/app.php");
    $messages = [];
    if (is_file($messagesFile)) {
        $messages = require $messagesFile;
    }
    return [
        'id' => $tier->id,
        'name' => app()->name,
        'tier' => $tier->id,
        'env' => envName(),
        'language' => language(),
        'languages' => languages(),
        'user' => app()->has('user') && isAuth() ? identity()->toArray([], ['profile']) : null,
        'token' => app()->has('user') && isAuth() ? jwtToken() : null,
        'isGuest' => isGuest(),
        'isAuth' => isAuth(),
        'route' => route(),
        'url' => [
            'self' => Url::base(true),
            'api' => Url::base(true) . $tier->api,
            'public' => baseAssetUrl(),
            'base' => [
                'absolute' => Url::base(true),
                'relative' => Url::base(),
            ],
        ],
        'translations' => $messages,
        'permissions' => [],
        'isMobile' => isMobile(),
        'isTablet' => isTablet(),
        'isDesktop' => isDesktop(),
        // 'settings' => Setting::fetch(),
        'firebase' => [
            'apiKey' => env('FIREBASE_API_KEY'),
            'authDomain' => env('FIREBASE_AUTH_DOMAIN'),
            'projectId' => env('FIREBASE_PROJECT_ID'),
            'storageBucket' => env('FIREBASE_STORAGE_BUCKET'),
            'messagingSenderId' => env('FIREBASE_MESSAGING_SENDER_ID'),
            'appId' => env('FIREBASE_APP_ID'),
            'measurementId' => env('FIREBASE_MEASUREMENT_ID'),
            'vapidKey' => env('FIREBASE_VAPID_KEY'),
        ],
        'recaptchaSiteKey' => env('RECAPTCHA_SITE_KEY'),
        ...$extra,
    ];
};
