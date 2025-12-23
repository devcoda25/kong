
import { Controller, Get, Query, Req } from '@nestjs/common';
import { PriceListService } from '../../services/wholesale/PriceListService';
import { Request } from 'express';

@Controller('wholesale/price-lists')
export class GetPriceListsController {
    constructor(private readonly service: PriceListService) { }

    @Get()
    async handle(@Req() req: Request, @Query('teamId') teamId: string) {
        return this.service.getByTeam(req.headers['authorization'], teamId);
    }
}
