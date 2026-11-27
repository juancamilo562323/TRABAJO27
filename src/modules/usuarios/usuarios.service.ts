import { Injectable } from '@nestjs/common';
import { conexion } from '../../database/database';

@Injectable()
export class UsuariosService {
  async listarUsuarios() {
    let resultado = await conexion.execute('select * from usuarios');
    return resultado;
  }

  async buscarUsuario(id: number) {
    let res = await conexion.execute('select * from usuarios where id=?', [id]);
    return res;
  }

  async crearUsuario(datos: any) {
    let res = await conexion.execute(
      'insert into usuarios(nombre,apellido,correo,password,id_rol) values (?,?,?,?,?)',
      [datos.nombre, datos.apellido, datos.correo, datos.password, datos.id_rol],
    );
    return res;
  }

  async actualizarUsuario(id: any, datos: any) {
    let respuesta = await conexion.execute(
      'update usuarios set nombre=?, apellido=?, correo=?, password=?, id_rol=? where id=?',
      [datos.nombre, datos.apellido, datos.correo, datos.password, datos.id_rol, id],
    );
    return respuesta;
  }

  async eliminarUsuario(id: any) {
    let respuesta = await conexion.execute('delete from usuarios where id=?', [
      id,
    ]);
    return respuesta;
  }
}