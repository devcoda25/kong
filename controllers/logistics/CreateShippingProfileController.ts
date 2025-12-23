
import { Controller, Post, Body, Req } from '@nestjs/common';
import { ShippingProfileService } from '../../services/logistics/ShippingProfileService';
import { Request } from 'express';

@Controller('logistics/shipping-profiles')
export class CreateShippingProfileController {
    constructor(private readonly service: ShippingProfileService) { }

    @Post()
    async handle(@Req() req: Request, @Body() body: any) {
        return this.service.create(req.headers['authorization'], body);
    }
}
