<?php

namespace Tests;

use PHPUnit\Framework\TestCase;

class I18nTest extends TestCase
{
    public function testFunctionsExist()
    {
        require_once __DIR__ . '/../i18n.php';
        $this->assertTrue(function_exists('getBrowserLanguage'));
        $this->assertTrue(function_exists('__'));
    }

    public function testTranslationFunctionReturnsKeyIfNotFound()
    {
        require_once __DIR__ . '/../i18n.php';
        $this->assertEquals('non_existent_key', __('non_existent_key'));
    }

    public function testTranslationFunctionReturnsValueIfFound()
    {
        require_once __DIR__ . '/../i18n.php';

        $result = __('home');
        $this->assertNotEmpty($result);
        $this->assertNotEquals('home', $result);
    }
}
