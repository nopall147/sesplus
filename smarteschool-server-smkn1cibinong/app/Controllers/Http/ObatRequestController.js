'use strict'

const ObatRequest = use('App/Models/ObatRequest')
const ObatStock = use('App/Models/ObatStock')

class ObatRequestController {
  async index ({ response }) {
    const requests = await ObatRequest.query()
      .with('stock1')
      .with('stock2')
      .fetch()
    return response.json(requests)
  }

  async store ({ request, response }) {
    const data = request.only([
      'student_name', 'student_class', 'borrowed_at',
      'stock_id_1', 'quantity_1', 'stock_id_2', 'quantity_2'
    ])
    const req = await ObatRequest.create(data)

    // Kurangi stok obat 1
    if (data.stock_id_1 && data.quantity_1) {
      const stock1 = await ObatStock.find(data.stock_id_1)
      if (stock1) {
        stock1.quantity = stock1.quantity - data.quantity_1
        await stock1.save()
      }
    }

    // Kurangi stok obat 2 (jika ada)
    if (data.stock_id_2 && data.quantity_2) {
      const stock2 = await ObatStock.find(data.stock_id_2)
      if (stock2) {
        stock2.quantity = stock2.quantity - data.quantity_2
        await stock2.save()
      }
    }

    return response.status(201).json(req)
  }

  async update({ params, request, response }) {
    const req = await ObatRequest.findOrFail(params.id)
    const data = request.only([
      'student_name', 'student_class', 'borrowed_at',
      'stock_id_1', 'quantity_1', 'stock_id_2', 'quantity_2'
    ])
    req.merge(data)
    await req.save()
    return response.json(req)
  }
}

module.exports = ObatRequestController