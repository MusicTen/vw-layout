'use strict'
const merge = Object.assign
const prodEnv = require('./prod.env')

module.exports = merge({}, prodEnv, {
  NODE_ENV: '"development"'
})
