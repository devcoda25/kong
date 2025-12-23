
import { Controller, Get, Query, Req } from '@nestjs/common';
import { SellerProfileService } from '../../services/seller-profile/SellerProfileService';
import { Request } from 'express';

@Controller('seller-profile')
export class GetOnboardingFeedbackController {
    constructor(private readonly service: SellerProfileService) { }

    @Get('sendback')
    async handle(@Req() req: Request, @Query('teamId') teamId: string) {
        return this.service.getFeedback(req.headers['authorization'], teamId);
    }
}
