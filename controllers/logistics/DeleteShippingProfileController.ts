
import { Controller, Delete, Param, Req } from '@nestjs/common';
import { ShippingProfileService } from '../../services/logistics/ShippingProfileService';
import { Request } from 'express';

@Controller('logistics/shipping-profiles')
export class DeleteShippingProfileController {
    constructor(private readonly service: ShippingProfileService) { }

    @Delete(':id')
    async handle(@Req() req: Request, @Param('id') id: string) {
        return this.service.delete(req.headers['authorization'], id);
    }
}
