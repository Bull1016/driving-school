<?php

// Ensure variables are global even if this file is included within a function/method (like in PHPUnit)
global $currentLang, $translations;

if (!function_exists('getBrowserLanguage')) {
    function getBrowserLanguage()
    {
        $lang = 'fr'; // Default
        if (isset($_SERVER['HTTP_ACCEPT_LANGUAGE'])) {
            $lang = substr($_SERVER['HTTP_ACCEPT_LANGUAGE'], 0, 2);
        }
        return $lang;
    }
}

if (!isset($currentLang)) {
    $currentLang = getBrowserLanguage();
}

$availableLangs = ['en', 'fr'];

if (!in_array($currentLang, $availableLangs)) {
    $currentLang = 'fr';
}

$translations = include(__DIR__ . "/lang/{$currentLang}.php");

if (!function_exists('__')) {
    function __($key)
    {
        global $translations;
        return (isset($translations) && isset($translations[$key])) ? $translations[$key] : $key;
    }
}
