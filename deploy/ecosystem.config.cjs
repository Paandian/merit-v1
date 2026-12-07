// PM2 definition for the subdomain deployment.
// https://pm2.keymetrics.io/docs/usage/application-declaration/
//
// The app root is the repository root (one level above deploy/).
// `.env` is loaded by Node at start (--env-file), because Nitro does not read
// `.env` on its own in production.

const path = require('path')

const appRoot = path.resolve(__dirname, '..')
const port = process.env.PORT || '3001'

module.exports = {
  apps: [
    {
      name: process.env.PM2_APP_NAME || 'merit-web',
      script: '.output/server/index.mjs',
      cwd: appRoot,
      node_args: `--env-file=${path.join(appRoot, '.env')}`,
      env: {
        NODE_ENV: 'production',
        PORT: port,
        NITRO_PORT: port,
        NITRO_HOST: '127.0.0.1',
      },
      instances: 1,
      exec_mode: 'fork',
      autorestart: true,
      max_restarts: 10,
      restart_delay: 5000,
      max_memory_restart: '512M',
      log_date_format: 'YYYY-MM-DD HH:mm:ss',
      error_file: path.join(appRoot, 'logs/error.log'),
      out_file: path.join(appRoot, 'logs/output.log'),
      merge_logs: true,
    },
  ],
}
