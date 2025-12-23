import { Controller, Get, Param, Req } from '@nestjs/common';
import { GetDealService } from '../../services/deal/GetDealService';
import { Request } from 'express';

@Controller('deal')
export class GetDealController {
    constructor(private readonly getDealService: GetDealService) { }

    @Get(':id')
    async handle(@Req() req: Request, @Param('id') id: string) {
        return this.getDealService.execute(req.headers['authorization'], id);
    }
}
