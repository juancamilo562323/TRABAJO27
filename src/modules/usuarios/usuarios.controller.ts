import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';

@Controller('usuarios')
export class UsuariosController {
  constructor(public usuariosService: UsuariosService) {}

  @Get()
  listar() {
    return this.usuariosService.listarUsuarios();
  }

  @Get(':id')
  buscar(@Param('id') id: string) {
    return this.usuariosService.buscarUsuario(Number(id));
  }

  @Post()
  crear(@Body() datos: any) {
    return this.usuariosService.crearUsuario(datos);
  }

  @Put(':id')
  actualizar(@Param('id') id: any, @Body() datos: any) {
    return this.usuariosService.actualizarUsuario(id, datos);
  }

  @Delete(':id')
  eliminar(@Param('id') id: any) {
    return this.usuariosService.eliminarUsuario(id);
  }
}