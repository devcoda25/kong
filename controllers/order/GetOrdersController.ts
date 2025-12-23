
import { Controller, Get, Query, Req } from '@nestjs/common';
import { OrderService } from '../../services/order/OrderService';
import { Request } from 'express';

@Controller('orders')
export class GetOrdersController {
    constructor(private readonly service: OrderService) { }

    @Get()
    async handle(@Req() req: Request, @Query('buyerId') buyerId: string) {
        return this.service.getHistory(req.headers['authorization'], buyerId);
    }
}
