import { Module } from '@nestjs/common';
import { CreateContractController } from '../../controllers/contract/CreateContractController';
import { GetContractController } from '../../controllers/contract/GetContractController';
import { EvmarkClient } from '../../providers/EvmarkClient';
import { CreateContractService } from '../../services/contract/CreateContractService';
import { GetContractService } from '../../services/contract/GetContractService';

@Module({
    controllers: [CreateContractController, GetContractController],
    providers: [EvmarkClient, CreateContractService, GetContractService],
})
export class ContractModule { }
