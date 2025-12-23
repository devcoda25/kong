import { Module } from '@nestjs/common';
import { CreateComplianceDocController } from '../../controllers/compliance/CreateComplianceDocController';
import { GetComplianceStatusController } from '../../controllers/compliance/GetComplianceStatusController';
import { GetComplianceRemindersController } from '../../controllers/compliance/GetComplianceRemindersController';
import { EvmarkClient } from '../../providers/EvmarkClient';
import { CreateComplianceDocService } from '../../services/compliance/CreateComplianceDocService';
import { ComplianceService } from '../../services/compliance/ComplianceService';

@Module({
    controllers: [
        CreateComplianceDocController,
        GetComplianceStatusController,
        GetComplianceRemindersController
    ],
    providers: [
        EvmarkClient,
        CreateComplianceDocService,
        ComplianceService
    ],
})
export class ComplianceModule { }
