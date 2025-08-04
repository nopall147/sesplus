'use strict'

/** @type {typeof import('@adonisjs/lucid/src/Lucid/Model')} */
const Model = use('Model')

class ObatRequest extends Model {
  static get table () {
    return 'uks_requests'
  }

  stock1 () {
    return this.belongsTo('App/Models/ObatStock', 'stock_id_1', 'id')
  }

  stock2 () {
    return this.belongsTo('App/Models/ObatStock', 'stock_id_2', 'id')
  }
}

module.exports = ObatRequest
