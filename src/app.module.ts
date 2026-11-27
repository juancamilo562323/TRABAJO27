import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RolesModule } from './modules/roles/roles.module';
import { UsuariosModule } from './modules/usuarios/usuarios.module';
import { AccesoModule } from './modules/acceso/acceso.module';
import { ProductosModule } from './modules/productos/productos.module';
import { ProveedoresModule } from './modules/proveedores/proveedores.module';
import { ProductosxproveedoresModule } from './modules/productosxproveedores/productosxproveedores.module';

@Module({
  imports: [RolesModule, UsuariosModule, AccesoModule, ProductosModule, ProveedoresModule, ProductosxproveedoresModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
