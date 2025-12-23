import { Module } from '@nestjs/common';
import { CreateListingController } from '../../controllers/catalog/CreateListingController';
import { GetListingController } from '../../controllers/catalog/GetListingController';
import { SearchController } from '../../controllers/catalog/SearchController';
import { EvmarkClient } from '../../providers/EvmarkClient';
import { CreateListingService } from '../../services/catalog/CreateListingService';
import { GetListingService } from '../../services/catalog/GetListingService';
import { SearchService } from '../../services/catalog/SearchService';
import { TemplatesController } from '../../controllers/catalog/templates/TemplatesController';
import { MediaController } from '../../controllers/catalog/media/MediaController';
import { CreateTemplateService } from '../../services/catalog/templates/CreateTemplateService';
import { GetTemplatesService } from '../../services/catalog/templates/GetTemplatesService';
import { AddMediaService } from '../../services/catalog/media/AddMediaService';
import { GetMediaService } from '../../services/catalog/media/GetMediaService';

@Module({
    controllers: [
        CreateListingController,
        GetListingController,
        SearchController,
        TemplatesController,
        MediaController
    ],
    providers: [
        CreateListingService,
        GetListingService,
        SearchService,
        EvmarkClient,
        CreateTemplateService,
        GetTemplatesService,
        AddMediaService,
        GetMediaService
    ],
})
export class CatalogModule { }
