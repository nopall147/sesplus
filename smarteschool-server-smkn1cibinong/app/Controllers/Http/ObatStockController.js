'use strict'

const ObatStock = use('App/Models/ObatStock')


class ObatStockController {
  async index ({ response }) {
    const stocks = await ObatStock.all()
    return response.json(stocks)
  }

  async store ({ request, response }) {
    const data = request.only([
      'name', 'brand_name', 'bought_at', 'expired_at',
      'type', 'description', 'quantity', 'photo_url'
    ])
    const stock = await ObatStock.create(data)
    return response.status(201).json(stock)
  }

  async update ({ params, request, response }) {
    const stock = await ObatStock.findOrFail(params.id)
    const data = request.only([
      'name', 'brand_name', 'bought_at', 'expired_at',
      'type', 'description', 'quantity', 'photo_url'
    ])
    stock.merge(data)
    await stock.save()
    return response.json(stock)
  }

  async destroy ({ params, response }) {
    const stock = await ObatStock.findOrFail(params.id)
    await stock.delete()
    return response.status(204).json({ message: 'Deleted' })
  }
}

module.exports = ObatStockController
