const React = require('react')
const { cloudflareBeaconToken } = require('./analytics-config.json')

exports.onRenderBody = ({ setPostBodyComponents }) => {
    if (!cloudflareBeaconToken) return

    setPostBodyComponents([
        React.createElement('script', {
            key: 'cloudflare-web-analytics',
            type: 'module',
            src: 'https://static.cloudflareinsights.com/beacon.min.js',
            'data-cf-beacon': JSON.stringify({ token: cloudflareBeaconToken }),
        }),
    ])
}
