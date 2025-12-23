import { Module } from '@nestjs/common';
import { ImportController } from '../../controllers/import/ImportController';
import { EvmarkClient } from '../../providers/EvmarkClient';
import { ImportService } from '../../services/import/ImportService';

@Module({
    controllers: [ImportController],
    providers: [EvmarkClient, ImportService],
})
export class ImportModule { }
