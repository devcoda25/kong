
import { Controller, Get, Query, Req } from '@nestjs/common';
import { ShippingProfileService } from '../../services/logistics/ShippingProfileService';
import { Request } from 'express';

@Controller('logistics/shipping-profiles')
export class GetShippingProfilesController {
    constructor(private readonly service: ShippingProfileService) { }

    @Get()
    async handle(@Req() req: Request, @Query('teamId') teamId: string) {
        return this.service.getByTeam(req.headers['authorization'], teamId);
    }
}
