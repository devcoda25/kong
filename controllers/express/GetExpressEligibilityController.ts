
import { Controller, Get, Query, Req } from '@nestjs/common';
import { ExpressService } from '../../services/express/ExpressService';
import { Request } from 'express';

@Controller('express')
export class GetExpressEligibilityController {
    constructor(private readonly service: ExpressService) { }

    @Get('eligibility')
    async handle(@Req() req: Request, @Query('listingId') listingId: string) {
        return this.service.getEligibility(req.headers['authorization'], listingId);
    }
}
