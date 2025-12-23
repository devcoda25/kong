import { Controller, Get, Param, Req } from '@nestjs/common';
import { GetOrderService } from '../../services/order/GetOrderService';
import { Request } from 'express';

@Controller('order')
export class GetOrderController {
    constructor(private readonly getOrderService: GetOrderService) { }

    @Get(':id')
    async handle(@Req() req: Request, @Param('id') id: string) {
        return this.getOrderService.execute(req.headers['authorization'], id);
    }
}
