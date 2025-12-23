
import { Module } from '@nestjs/common';
import { EvmarkClient } from '../../providers/EvmarkClient';
import { CartService } from '../../services/cart/CartService';
import { ValidateCartController } from '../../controllers/cart/ValidateCartController';

@Module({
    controllers: [ValidateCartController],
    providers: [EvmarkClient, CartService],
})
export class CartModule { }
