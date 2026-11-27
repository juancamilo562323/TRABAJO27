import { Module } from '@nestjs/common';
import { ProductosxproveedoresController } from './productosxproveedores.controller';
import { ProductosxproveedoresService } from './productosxproveedores.service';

@Module({
  controllers: [ProductosxproveedoresController],
  providers: [ProductosxproveedoresService]
})
export class ProductosxproveedoresModule {}
