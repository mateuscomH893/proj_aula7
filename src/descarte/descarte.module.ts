import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { DescarteController } from './descarte.controller';
import { DescarteService } from './descarte.service';
import { Descarte } from './descarte.model';
import * as mongoose from 'mongoose';

const DescarteSchema = new mongoose.Schema({
  nomePonto: String,
  bairro: String,
  tipoLocal: String,
  categoriasAceitas: [String],
  lat: Number,
  lon: Number,
});

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Descarte.name, schema: DescarteSchema },
    ]),
  ],
  controllers: [DescarteController],
  providers: [DescarteService],
})
export class DescarteModule {}
