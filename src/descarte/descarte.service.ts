import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Descarte } from './descarte.model';

@Injectable()
export class DescarteService {
  constructor(
    @InjectModel(Descarte.name)
    private descarteModel: Model<Descarte>,
  ) {}

  async create(body: Descarte) {
    const novo = new this.descarteModel(body);
    return novo.save();
  }

  async readAll() {
    return this.descarteModel.find().exec();
  }

  async readById(id: string) {
    const item = await this.descarteModel.findById(id);
    if (!item) throw new NotFoundException('Ponto não encontrado');
    return item;
  }

  async delete(id: string) {
    const result = await this.descarteModel.deleteOne({ _id: id }).exec();
    if (result.deletedCount === 0)
      throw new NotFoundException('Ponto não encontrado');
    return { message: 'Removido com sucesso' };
  }

async update(id: string, body: Partial<Descarte>) {
  const item = await this.descarteModel.findById(id);
  if (!item) throw new NotFoundException('Ponto não encontrado');

  Object.assign(item, body);

  await item.save();
  return { message: 'Atualizado com sucesso' };
}
}
