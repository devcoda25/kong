
import { Module } from '@nestjs/common';
import { GetStorefrontController } from '../../controllers/storefront/GetStorefrontController';
import { StorefrontService } from '../../services/storefront/StorefrontService';
import { EvmarkClient } from '../../providers/EvmarkClient';

@Module({
    controllers: [GetStorefrontController],
    providers: [StorefrontService, EvmarkClient],
})
export class StorefrontModule { }
