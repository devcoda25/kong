import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { KafkaModule } from './kafka/kafka.module';
import { AuthModule } from './routes/auth/auth.module';
import { UserModule } from './routes/user/user.module';
import { CatalogModule } from './routes/catalog/catalog.module';
import { OrderModule } from './routes/order/order.module';
import { TeamModule } from './routes/team/team.module';
import { ComplianceModule } from './routes/compliance/compliance.module';
import { FinanceModule } from './routes/finance/finance.module';
import { DealModule } from './routes/deal/deal.module';
import { ContractModule } from './routes/contract/contract.module';
import { CreatorModule } from './routes/creator/creator.module';
import { DisputeModule } from './routes/dispute/dispute.module';
import { ImportModule } from './routes/import/import.module';
import { LiveSessionModule } from './routes/livesession/livesession.module';
import { ExpressModule } from './routes/express/express.module';
import { OpsModule } from './routes/ops/ops.module';
import { ShippingModule } from './routes/logistics/shipping.module';
import { StorefrontModule } from './routes/storefront/storefront.module';
import { WholesaleModule } from './routes/wholesale/wholesale.module';
import { ServicesModule } from './routes/services/services.module';
import { CartModule } from './routes/cart/cart.module';
import { SellerProfileModule } from './routes/seller-profile/seller-profile.module';

@Module({
    imports: [
        ConfigModule.forRoot({ isGlobal: true }),
        // KafkaModule,
        AuthModule,
        UserModule,
        CatalogModule,
        OrderModule,
        TeamModule,
        ComplianceModule,
        FinanceModule,
        DealModule,
        ContractModule,
        CreatorModule,
        DisputeModule,
        ImportModule,
        LiveSessionModule,
        ExpressModule,
        OpsModule,
        ShippingModule,
        StorefrontModule,
        WholesaleModule,
        ServicesModule,
        CartModule,
        SellerProfileModule
    ],
    controllers: [],
    providers: [],
})
export class AppModule { }
