'use strict'

/** @type {typeof import('@adonisjs/lucid/src/Lucid/Model')} */
const Model = use('Model')

class ObatStock extends Model {
  static get table () {
    return 'uks_stocks'
  }

  requests () {
    return this.hasMany('App/Models/ObatRequest', 'id', 'stock_id_1')
  }
}

module.exports = ObatStock
