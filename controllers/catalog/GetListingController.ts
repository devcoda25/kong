import { Controller, Get, Param, Req } from '@nestjs/common';
import { GetListingService } from '../../services/catalog/GetListingService';
import { Request } from 'express';

@Controller('catalog/listing')
export class GetListingController {
    constructor(private readonly getListingService: GetListingService) { }

    @Get(':id')
    async handle(@Req() req: Request, @Param('id') id: string) {
        return this.getListingService.execute(req.headers['authorization'], id);
    }
}
