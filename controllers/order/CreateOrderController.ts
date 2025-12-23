
import { Controller, Post, Body, Req } from '@nestjs/common';
import { OrderService } from '../../services/order/OrderService';
import { Request } from 'express';

@Controller('orders')
export class CreateOrderController {
    constructor(private readonly service: OrderService) { }

    @Post()
    async handle(@Req() req: Request, @Body() body: any) {
        return this.service.createMixedOrder(req.headers['authorization'], body);
    }
}
