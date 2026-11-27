import { Test, TestingModule } from '@nestjs/testing';
import { ProductosxproveedoresService } from './productosxproveedores.service';

describe('ProductosxproveedoresService', () => {
  let service: ProductosxproveedoresService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProductosxproveedoresService],
    }).compile();

    service = module.get<ProductosxproveedoresService>(ProductosxproveedoresService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
