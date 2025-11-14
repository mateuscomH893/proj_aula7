import { Controller, Get, Post, Patch, Delete, Body, Param } from '@nestjs/common';
import { DescarteService } from './descarte.service';

@Controller('descarte')
export class DescarteController {
  constructor(private service: DescarteService) {}

  @Post()
  create(@Body() body: any) {
    return this.service.create(body);
  }

  @Get()
  readAll() {
    return this.service.readAll();
  }

  @Get(':id')
  readOne(@Param('id') id: string) {
    return this.service.readById(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: any) {
    return this.service.update(id, body);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.service.delete(id);
  }
}
