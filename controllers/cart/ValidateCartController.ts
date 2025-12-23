
import { Controller, Post, Body, Req } from '@nestjs/common';
import { CartService } from '../../services/cart/CartService';
import { Request } from 'express';

@Controller('cart/validate')
export class ValidateCartController {
    constructor(private readonly service: CartService) { }

    @Post()
    async handle(@Req() req: Request, @Body() body: any) {
        return this.service.validate(req.headers['authorization'], body.items);
    }
}
