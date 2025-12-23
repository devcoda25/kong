
import { Controller, Get, Param } from '@nestjs/common';
import { StorefrontService } from '../../services/storefront/StorefrontService';

@Controller('storefront')
export class GetStorefrontController {
    constructor(private readonly service: StorefrontService) { }

    @Get(':slug')
    async handle(@Param('slug') slug: string) {
        return this.service.getPublicProfile(slug);
    }
}
