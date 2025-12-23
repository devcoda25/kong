
import { Controller, Get, Query, Req } from '@nestjs/common';
import { WholesaleService } from '../../services/wholesale/WholesaleService';
import { Request } from 'express';

@Controller('wholesale/application/status')
export class GetWholesaleStatusController {
    constructor(private readonly service: WholesaleService) { }

    @Get()
    async handle(@Req() req: Request, @Query('teamId') teamId: string) {
        return this.service.getStatus(req.headers['authorization'], teamId);
    }
}
