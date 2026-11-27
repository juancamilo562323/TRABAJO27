import { Test, TestingModule } from '@nestjs/testing';
import { ProductosxproveedoresController } from './productosxproveedores.controller';

describe('ProductosxproveedoresController', () => {
  let controller: ProductosxproveedoresController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductosxproveedoresController],
    }).compile();

    controller = module.get<ProductosxproveedoresController>(ProductosxproveedoresController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
