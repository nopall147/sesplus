'use strict';

const Database = use('Database');

class ObatReturnController {
  async index({ response }) {
    try {
      const requests = await Database
        .from('uks_requests')
        .where('status', '!=', 'selesai');

      return response.json(requests);
    } catch (error) {
      return response.status(500).json({ message: 'Gagal mengambil data' });
    }
  }

  async update({ params, request, response }) {
    try {
      await Database
        .table('uks_requests')
        .where('id', params.id)
        .update({ status: 'selesai' });

      return response.json({ message: 'Obat berhasil dikembalikan' });
    } catch (error) {
      return response.status(500).json({ message: 'Gagal mengembalikan obat' });
    }
  }
}

module.exports = ObatReturnController;
