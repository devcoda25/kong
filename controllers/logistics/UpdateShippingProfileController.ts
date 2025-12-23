
import { Controller, Patch, Body, Param, Req } from '@nestjs/common';
import { ShippingProfileService } from '../../services/logistics/ShippingProfileService';
import { Request } from 'express';

@Controller('logistics/shipping-profiles')
export class UpdateShippingProfileController {
    constructor(private readonly service: ShippingProfileService) { }

    @Patch(':id')
    async handle(@Req() req: Request, @Param('id') id: string, @Body() body: any) {
        return this.service.update(req.headers['authorization'], id, body);
    }
}
