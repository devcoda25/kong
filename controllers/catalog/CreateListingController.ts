import { Controller, Post, Body, Req } from '@nestjs/common';
import { CreateListingService } from '../../services/catalog/CreateListingService';
import { Request } from 'express';

@Controller('catalog/listing')
export class CreateListingController {
    constructor(private readonly createListingService: CreateListingService) { }

    @Post()
    async handle(@Req() req: Request, @Body() body: any) {
        return this.createListingService.execute(req.headers['authorization'], body);
    }
}
