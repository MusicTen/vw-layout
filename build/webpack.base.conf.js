'use strict'
const path = require('path')
const webpack = require('webpack')
const VueLoaderPlugin = require('vue-loader/lib/plugin')
const HtmlWebpackPlugin = require('html-webpack-plugin')
const CopyWebpackPlugin = require('copy-webpack-plugin')
const MiniCssExtractPlugin = require('mini-css-extract-plugin')
const config = require('../config')

module.exports = (production) => {
  const options = production ? config.build : config.dev
  const asset = name => path.posix.join(options.assetsSubDirectory, name)
  const sourceMap = production ? options.productionSourceMap : options.cssSourceMap

  return {
    mode: production ? 'production' : 'development',
    context: path.resolve(__dirname, '..'),
    entry: { app: './src/main.js' },
    output: {
      path: config.build.assetsRoot,
      filename: asset(production ? 'js/[name].[contenthash].js' : 'js/[name].js'),
      publicPath: options.assetsPublicPath,
      clean: production
    },
    devtool: production && !sourceMap ? false : options.devtool,
    resolve: {
      extensions: ['.js', '.vue', '.json'],
      alias: { 'vue$': 'vue/dist/vue.esm.js', '@': path.resolve(__dirname, '../src') }
    },
    module: {
      rules: [
        { test: /\.vue$/, loader: 'vue-loader' },
        { test: /\.js$/, exclude: /node_modules/, loader: 'babel-loader' },
        {
          test: /\.css$/,
          use: [
            production ? { loader: MiniCssExtractPlugin.loader, options: { esModule: false } } : 'vue-style-loader',
            { loader: 'css-loader', options: { esModule: false, sourceMap } },
            { loader: 'postcss-loader', options: { sourceMap } }
          ]
        },
        ...[
          [/\.(png|jpe?g|gif|svg)$/i, 'img'],
          [/\.(mp4|webm|ogg|mp3|wav|flac|aac)$/i, 'media'],
          [/\.(woff2?|eot|ttf|otf)$/i, 'fonts']
        ].map(([test, dir]) => ({
          test,
          type: 'asset',
          parser: { dataUrlCondition: { maxSize: 10000 } },
          generator: { filename: asset(dir + '/[name].[hash:7][ext]') }
        }))
      ]
    },
    plugins: [
      new VueLoaderPlugin(),
      new webpack.DefinePlugin({ 'process.env': production ? require('../config/prod.env') : require('../config/dev.env') }),
      new HtmlWebpackPlugin({ template: 'index.html', filename: production ? options.index : 'index.html' }),
      new CopyWebpackPlugin({ patterns: [
        { from: 'static', to: options.assetsSubDirectory, noErrorOnMissing: true, globOptions: { dot: false } }
      ] }),
      ...(production ? [new MiniCssExtractPlugin({ filename: asset('css/[name].[contenthash].css') })] : [])
    ]
  }
}
