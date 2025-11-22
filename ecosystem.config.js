module.exports = {
  apps: [{
    name: 'hamrabazar-mobile',
    script: 'npx',
    args: 'expo start --web --port 3001',
    cwd: '/root/my-android-app',
    env: {
      NODE_ENV: 'production',
      PORT: 3001
    },
    watch: false,
    autorestart: true,
    max_restarts: 10,
    min_uptime: '10s'
  }]
}
