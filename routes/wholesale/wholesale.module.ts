
import { Module } from '@nestjs/common';
import { EvmarkClient } from '../../providers/EvmarkClient';

// Wholesale
import { WholesaleService } from '../../services/wholesale/WholesaleService';
import { SubmitWholesaleApplicationController } from '../../controllers/wholesale/SubmitWholesaleApplicationController';
import { GetWholesaleStatusController } from '../../controllers/wholesale/GetWholesaleStatusController';
import { ReviewWholesaleApplicationController } from '../../controllers/wholesale/ReviewWholesaleApplicationController';

// Price Lists
import { PriceListService } from '../../services/wholesale/PriceListService';
import { CreatePriceListController } from '../../controllers/wholesale/CreatePriceListController';
import { GetPriceListsController } from '../../controllers/wholesale/GetPriceListsController';
import { QuoteService } from '../../services/wholesale/QuoteService';
import { QuoteController } from '../../controllers/wholesale/QuoteController';

@Module({
    controllers: [
        SubmitWholesaleApplicationController,
        GetWholesaleStatusController,
        ReviewWholesaleApplicationController,
        CreatePriceListController,
        GetPriceListsController,
        QuoteController
    ],
    providers: [
        EvmarkClient,
        WholesaleService,
        PriceListService,
        QuoteService
    ],
})
export class WholesaleModule { }
