
import { Controller, Get, Query, Req } from '@nestjs/common';
import { SellerProfileService } from '../../services/seller-profile/SellerProfileService';
import { Request } from 'express';

@Controller('seller-profile')
export class GetOnboardingStatusController {
    constructor(private readonly service: SellerProfileService) { }

    @Get('status')
    async handle(@Req() req: Request, @Query('teamId') teamId: string) {
        return this.service.getStatus(req.headers['authorization'], teamId);
    }
}
