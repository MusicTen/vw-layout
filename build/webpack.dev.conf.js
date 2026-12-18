'use strict'
const config = require('../config').dev
const webpackConfig = require('./webpack.base.conf')(false)

webpackConfig.watchOptions = { poll: config.poll }
webpackConfig.devServer = {
  historyApiFallback: true,
  hot: true,
  static: false,
  compress: true,
  host: process.env.HOST || config.host,
  port: Number(process.env.PORT || config.port),
  open: config.autoOpenBrowser,
  client: {
    logging: 'warn',
    overlay: config.errorOverlay ? { warnings: false, errors: true } : false
  },
  proxy: Object.entries(config.proxyTable).map(([context, options]) => ({
    context: [context],
    ...(typeof options === 'string' ? { target: options } : options)
  }))
}

module.exports = webpackConfig
