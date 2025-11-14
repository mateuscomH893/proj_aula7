// src/registro/registro.controller.ts

import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Query
} from '@nestjs/common';
import { RegistroService } from './registro.service';

@Controller('registro')
export class RegistroController {
  constructor(private service: RegistroService) {}

  @Post()
  create(@Body() body: any) {
    return this.service.create(body);
  }

  @Get()
  readAll(@Query() q: any) {
    if (q.pontoId) return this.service.findByPonto(q.pontoId);
    if (q.tipoResiduo) return this.service.findByTipo(q.tipoResiduo);
    if (q.nomeUsuario) return this.service.findByUsuario(q.nomeUsuario);
    if (q.dataInicio || q.dataFim)
      return this.service.findByDateRange(q.dataInicio, q.dataFim);

    return this.service.readAll();
  }

  // 🔥 ESTA ROTA **PRECISA ESTAR AQUI EM CIMA**
  @Get('relatorio')
  getRelatorio() {
    return this.service.getRelatorio();
  }

  // 🔥 ESTA ROTA VEM POR ÚLTIMO
  @Get(':id')
  readById(@Param('id') id: string) {
    return this.service.readById(id);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.service.delete(id);
  }
}
