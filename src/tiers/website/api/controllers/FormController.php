<?php

namespace app\tiers\website\api\controllers;

use app\components\inherits\rest\Controller;
use Exception;
use yii\web\BadRequestHttpException;
use yii\web\HttpException;

class FormController extends Controller
{
    public function beforeAction($action)
    {

        try {
            $url = 'https://www.google.com/recaptcha/api/siteverify';
            $data = [
                'secret' => param('captchaSecretKey'),
                'response' => post('data')['recap'],
            ];
            $options = [
                'http' => [
                    'header' => "Content-type: application/x-www-form-urlencoded\r\n",
                    'method' => 'POST',
                    'content' => http_build_query($data)
                ]
            ];
            $context = stream_context_create($options);
            $response = json_decode(file_get_contents($url, false, $context));
            if (!$response || !$response->success) {
                throw new BadRequestHttpException('Invalid captcha');
            }
            return true;
        } catch (BadRequestHttpException $e) {
            error($e->getMessage());
            throw $e;
        } catch (Exception $e) {
            error($e->getMessage());
            throw new HttpException(500, 'Internal Server Error');
        }
        return parent::beforeAction($action);
    }
    public function actionContactForm()
    {
        $data = post('data');
        $subject = 'Tala  | Contact US';
        $message = mailer()->compose(['html' => '@resources/mail/contact-form/html.php'], ['data' => $data])

            ->setFrom([param('senderEmail')  => param('senderName')])
            ->setTo([param('receiveEmail') => param('receiveName')])
            ->setSubject($subject);

        $message->send();
        return 'Done';
    }
    public function actionTreeForm(){
        $data = post('data');
        $treeData = post('treeData');
        $subject = 'Tala  | Tree Species';
        $message = mailer()->compose(['html' => '@resources/mail/tree-form/html.php'], ['data' => $data , 'treedata'=> $treeData])

            ->setFrom([param('senderEmail')  => param('senderName')])
            ->setTo([param('receiveEmail') => param('receiveName')])
            ->setSubject($subject);

        $message->send();


    }


}
