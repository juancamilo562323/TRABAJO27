import { Controller, Post, Body, HttpCode } from '@nestjs/common';
import { AccesoService } from './acceso.service';

@Controller('acceso')
export class AccesoController {

  constructor(private accesoService: AccesoService) {}

  @Post('registro')
  registrar(@Body() datos: any) {
    return this.accesoService.registro(datos);
  }


  @Post('logeo')
  @HttpCode(201)
  logeo(@Body() datos: any) {
    return this.accesoService.logeo(datos);
  }
}