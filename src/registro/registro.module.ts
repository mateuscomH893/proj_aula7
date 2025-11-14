// src/registro/registro.module.ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import * as mongoose from 'mongoose';

import { RegistroController } from './registro.controller';
import { RegistroService } from './registro.service';
import { Registro } from './registro.model';
import { Descarte } from '../descarte/descarte.model';

// Schema do Registro (no estilo do professor)
const RegistroSchema = new mongoose.Schema({
  nomeUsuario: String,
  pontoId: String,
  tipoResiduo: String,
  data: Date,
});

// Schema do Descarte (importado só para leitura no relatório)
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
      { name: Registro.name, schema: RegistroSchema },
      { name: Descarte.name, schema: DescarteSchema }
    ])
  ],
  controllers: [RegistroController],
  providers: [RegistroService],
})
export class RegistroModule {}
