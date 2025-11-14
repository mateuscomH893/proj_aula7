// src/registro/registro.service.ts

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Registro } from './registro.model';
import { Descarte } from '../descarte/descarte.model';

@Injectable()
export class RegistroService {
  constructor(
    @InjectModel(Registro.name)
    private registroModel: Model<Registro>,

    @InjectModel(Descarte.name)
    private descarteModel: Model<Descarte>,
  ) {}

  // ============================================================
  // CRUD
  // ============================================================

  async create(body: any) {
    body.data = body.data ? new Date(body.data) : new Date();
    const novo = new this.registroModel(body);
    return novo.save();
  }

  async readAll() {
    return this.registroModel.find().exec();
  }

  async readById(id: string) {
    const item = await this.registroModel.findById(id).exec();
    if (!item) throw new NotFoundException('Registro não encontrado');
    return item;
  }

  async delete(id: string) {
    const result = await this.registroModel.deleteOne({ _id: id }).exec();

    if (result.deletedCount === 0)
      throw new NotFoundException('Registro não encontrado');

    return { message: 'Removido com sucesso' };
  }

  // ============================================================
  // FILTROS
  // ============================================================

  async findByPonto(pontoId: string) {
    return this.registroModel.find({ pontoId }).exec();
  }

  async findByTipo(tipoResiduo: string) {
    return this.registroModel.find({ tipoResiduo }).exec();
  }

  async findByUsuario(nomeUsuario: string) {
    return this.registroModel.find({
      nomeUsuario: new RegExp(nomeUsuario, 'i'),
    }).exec();
  }

  async findByDateRange(dataInicio?: string, dataFim?: string) {
    const query: any = {};

    if (dataInicio || dataFim) {
      query.data = {};
      if (dataInicio) query.data.$gte = new Date(dataInicio);
      if (dataFim) query.data.$lte = new Date(dataFim);
    }

    return this.registroModel.find(query).exec();
  }

  // ============================================================
  // RELATÓRIO
  // ============================================================

  async getRelatorio() {
    try {

      // total de pontos cadastrados
      const totalPontos = await this.descarteModel.countDocuments();

      // total de usuários distintos
      const usuarios = await this.registroModel.distinct('nomeUsuario');
      const totalUsuarios = usuarios.length;

      // tipo de resíduo mais frequente
      const tipoAggr = await this.registroModel.aggregate([
        { $group: { _id: '$tipoResiduo', total: { $sum: 1 } } },
        { $sort: { total: -1 } },
        { $limit: 1 },
      ]);

      const tipoMais = tipoAggr[0]?._id ?? null;

      // ponto com maior número de registros
      const pontoAggr = await this.registroModel.aggregate([
        { $group: { _id: '$pontoId', total: { $sum: 1 } } },
        { $sort: { total: -1 } },
        { $limit: 1 },
      ]);

      let pontoMaisInfo: any = null;

      if (pontoAggr.length > 0) {
        const pontoDoc = await this.descarteModel.findById(pontoAggr[0]._id).exec();
        if (pontoDoc) {
          pontoMaisInfo = {
            pontoId: pontoDoc._id.toString(),
            nome: pontoDoc.nomePonto,
            total: pontoAggr[0].total,
          };
        }
      }

      // últimos 30 dias
      const hoje = new Date();
      const inicio30 = new Date();
      inicio30.setDate(hoje.getDate() - 29);

      const total30 = await this.registroModel.countDocuments({
        data: { $gte: inicio30, $lte: hoje },
      });

      const mediaPorDia = total30 / 30;

      // período anterior (30–59 dias atrás)
      const inicio60 = new Date();
      inicio60.setDate(hoje.getDate() - 59);
      const fim30 = new Date();
      fim30.setDate(hoje.getDate() - 30);

      const qtdAnterior = await this.registroModel.countDocuments({
        data: { $gte: inicio60, $lte: fim30 },
      });

      let percVariacao: number | null = null;

      if (qtdAnterior === 0) {
        percVariacao = total30 === 0 ? 0 : 100;
      } else {
        percVariacao = ((total30 - qtdAnterior) / qtdAnterior) * 100;
      }

      return {
        localComMaisRegistros: pontoMaisInfo,
        tipoResiduoMaisFrequente: tipoMais,
        mediaDescartesPorDiaUltimos30Dias: mediaPorDia,
        numeroTotalUsuarios: totalUsuarios,
        totalPontosCadastrados: totalPontos,
        percentualVariacaoComparadoMesAnterior: percVariacao,
      };

    } catch (err: any) {
      console.error('[RELATORIO] ERRO:', err);
      throw new Error('Erro interno ao gerar relatório: ' + err.message);
    }
  }
}
