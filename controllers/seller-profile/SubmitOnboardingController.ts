
import { Controller, Post, Body, Req } from '@nestjs/common';
import { SellerProfileService } from '../../services/seller-profile/SellerProfileService';
import { Request } from 'express';

@Controller('seller-profile')
export class SubmitOnboardingController {
    constructor(private readonly service: SellerProfileService) { }

    @Post('submit')
    async handle(@Req() req: Request, @Body() body: any) {
        return this.service.submitOnboarding(req.headers['authorization'], body);
    }
}
