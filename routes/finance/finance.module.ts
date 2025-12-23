import { Module } from '@nestjs/common';
import { GetWalletController } from '../../controllers/finance/GetWalletController';
import { GetTransactionsController } from '../../controllers/finance/GetTransactionsController';
import { PayoutMethodController } from '../../controllers/finance/PayoutMethodController';

import { GetWalletService } from '../../services/finance/GetWalletService';
import { GetTransactionsService } from '../../services/finance/GetTransactionsService';
import { PayoutMethodService } from '../../services/finance/PayoutMethodService';

import { EvmarkClient } from '../../providers/EvmarkClient';

@Module({
    controllers: [GetWalletController, GetTransactionsController, PayoutMethodController],
    providers: [GetWalletService, GetTransactionsService, PayoutMethodService, EvmarkClient],
})
export class FinanceModule { }
