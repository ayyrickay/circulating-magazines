<?php
header('Content-Type: application/javascript; charset=utf-8');

$config = [
  'projectToken' => getenv('POSTHOG_PROJECT_TOKEN') ?: '',
  'host' => getenv('POSTHOG_HOST') ?: '',
];

echo 'window.__POSTHOG_CONFIG__ = ' . json_encode($config, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) . ';';
