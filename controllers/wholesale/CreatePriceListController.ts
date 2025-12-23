
import { Controller, Post, Body, Req } from '@nestjs/common';
import { PriceListService } from '../../services/wholesale/PriceListService';
import { Request } from 'express';

@Controller('wholesale/price-lists')
export class CreatePriceListController {
    constructor(private readonly service: PriceListService) { }

    @Post()
    async handle(@Req() req: Request, @Body() body: any) {
        return this.service.create(req.headers['authorization'], body);
    }
}
