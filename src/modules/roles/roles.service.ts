import { Injectable } from '@nestjs/common';
import { conexion } from '../../database/database';

@Injectable()
export class RolesService {
  async listarRol() {
    let resultado = await conexion.execute('select * from roles');
    return resultado;
  }

  async buscarRol(id: number) {
    let res = await conexion.execute('select * from roles where id=?', [id]);
    return res;
  }

  async crearRol(datos: any) {
    let res = await conexion.execute(
      'insert into roles(nombre,descripcion) values (?,?)',
      [datos.nombre, datos.descripcion],
    );
    return res;
  }

  async actualizarRol(id: any, datos: any) {
    let respuesta = await conexion.execute(
      'update roles set nombre=?, descripcion=? where id=?',
      [datos.nombre, datos.descripcion, id],
    );
    return respuesta;
  }

  async eliminarRol(id: any) {
    let respuesta = await conexion.execute('delete from roles where id=?', [
      id,
    ]);
    return respuesta;
  }
}