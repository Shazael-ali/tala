<?php

ini_set('memory_limit','-1');
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);


if (isset($_SERVER['HTTP_ORIGIN'])) {
    header('Access-Control-Allow-Origin: *');
    header('Access-Control-Allow-Credentials: true');
    header('Access-Control-Max-Age: 0'); // 86400 : cache for 1 day

    header("Cache-Control: no-store, no-cache, must-revalidate, max-age=0");
    header("Cache-Control: post-check=0, pre-check=0", false);
    header("Pragma: no-cache");

    header('Access-Control-Expose-Headers: X-Pagination-Current-Page, X-Pagination-Total-Count, X-Pagination-Per-Page, X-Pagination-Page-Count, X-FirePHP-Version');
}

// Access-Control headers are received during OPTIONS requests
if ('OPTIONS' == $_SERVER['REQUEST_METHOD']) {
    if (isset($_SERVER['HTTP_ACCESS_CONTROL_REQUEST_METHOD'])) {
        header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
    }

    if (isset($_SERVER['HTTP_ACCESS_CONTROL_REQUEST_HEADERS'])) {
        header("Access-Control-Allow-Headers: {$_SERVER['HTTP_ACCESS_CONTROL_REQUEST_HEADERS']}");
    }

    exit(0);
}

session_save_path(dirname(__DIR__).'/runtime/sessions');

require dirname(__DIR__) . '/vendor/autoload.php';

createApp(dirname(__DIR__));
