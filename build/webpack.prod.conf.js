'use strict'
const config = require('../config').build
const webpackConfig = require('./webpack.base.conf')(true)

webpackConfig.optimization = {
  runtimeChunk: 'single',
  splitChunks: { chunks: 'all' }
}

if (config.productionGzip) {
  const CompressionPlugin = require('compression-webpack-plugin')
  webpackConfig.plugins.push(new CompressionPlugin({
    test: new RegExp('\\.(' + config.productionGzipExtensions.join('|') + ')$'),
    threshold: 10240,
    minRatio: 0.8
  }))
}

if (config.bundleAnalyzerReport) {
  const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer')
  webpackConfig.plugins.push(new BundleAnalyzerPlugin())
}

module.exports = webpackConfig
