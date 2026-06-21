// ecosystem.config.js — PM2 process manager configuration
// Usage:
//   pm2 start ecosystem.config.js          (start)
//   pm2 restart ecosystem.config.js        (restart)
//   pm2 reload ecosystem.config.js         (zero-downtime reload)
//   pm2 stop ecosystem.config.js           (stop)
//   pm2 save && pm2 startup                (auto-start on server reboot)

module.exports = {
  apps: [
    {
      name: 'sthapathi-api',
      script: 'index.js',
      cwd: '/var/www/sthapathi/server', // ← adjust to your VPS path
      instances: 1,
      autorestart: true,
      watch: false,           // never watch in production
      max_memory_restart: '300M',
      env_production: {
        NODE_ENV: 'production',
        PORT: 5000,
      },
      log_date_format: 'YYYY-MM-DD HH:mm:ss',
      error_file: '/var/log/pm2/sthapathi-error.log',
      out_file: '/var/log/pm2/sthapathi-out.log',
      merge_logs: true,
      restart_delay: 3000,    // wait 3s before restart on crash
      max_restarts: 10,
    }
  ]
};
