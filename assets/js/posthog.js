const config = window.__POSTHOG_CONFIG__
const isDevelopment = ['localhost', '127.0.0.1', '::1'].includes(window.location.hostname)

if (!config?.projectToken) {
  if (isDevelopment) {
    throw new Error('POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once POSTHOG_PROJECT_TOKEN is configured')
  }
} else if (!config.host) {
  if (isDevelopment) {
    throw new Error('POSTHOG_HOST variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once POSTHOG_HOST is configured')
  }
} else {
  !function (t, e) {
    var o, n, p, r
    e.__SV || (window.posthog = e, e._i = [], e.init = function (i, s, a) {
      function g (t, e) {
        var o = e.split('.')
        2 == o.length && (t = t[o[0]], e = o[1]), t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))) }
      }
      (p = t.createElement('script')).type = 'text/javascript', p.crossOrigin = 'anonymous', p.async = !0, p.src = s.api_host.replace('.i.posthog.com', '-assets.i.posthog.com') + '/static/array.js', (r = t.getElementsByTagName('script')[0]).parentNode.insertBefore(p, r)
      var u = e
      for (void 0 !== a ? u = e[a] = [] : a = 'posthog', u.people = u.people || [], Object.defineProperty(u, 'toString', { configurable: !0, enumerable: !0, writable: !0, value: function (t) { var e = 'posthog'; return 'posthog' !== a && (e += '.' + a), t || (e += ' (stub)'), e } }), Object.defineProperty(u.people, 'toString', { configurable: !0, enumerable: !0, writable: !0, value: function () { return u.toString(1) } }), o = 'init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagResult isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug'.split(' '), n = 0; n < o.length; n++) g(u, o[n])
      e._i.push([i, s, a])
    }, e.__SV = 1)
  }(document, window.posthog || [])

  window.posthog.init(config.projectToken, {
    api_host: config.host,
    defaults: '2026-08-30',
    capture_exceptions: {
      capture_unhandled_errors: true,
      capture_unhandled_rejections: true,
      capture_console_errors: false
    },
    logs: {
      serviceName: 'circulating-magazines-web',
      environment: isDevelopment ? 'development' : 'production',
      serviceVersion: '1.0.0'
    },
    loaded: () => window.dispatchEvent(new Event('posthog:loaded'))
  })
}
