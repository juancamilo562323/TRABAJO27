import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { RolesService } from './roles.service';

@Controller('roles')
export class RolesController {
  constructor(public rolesService: RolesService) {}

  @Get()
  listar() {
    return this.rolesService.listarRol();
  }

  @Get(':id')
  buscar(@Param('id') id: string) {
    return this.rolesService.buscarRol(Number(id));
  }

  @Post()
  crear(@Body() datos: any) {
    return this.rolesService.crearRol(datos);
  }

  @Put(':id')
  actualizar(@Param('id') id: any, @Body() datos: any) {
    return this.rolesService.actualizarRol(id, datos);
  }

  @Delete(':id')
  eliminar(@Param('id') id: any) {
    return this.rolesService.eliminarRol(id);
  }
}