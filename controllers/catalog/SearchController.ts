
import { Controller, Post, Body, Req } from '@nestjs/common';
import { SearchService } from '../../services/catalog/SearchService';
import { Request } from 'express';

@Controller('catalog/search')
export class SearchController {
    constructor(private readonly service: SearchService) { }

    @Post()
    async handle(@Req() req: Request, @Body() body: any) {
        return this.service.search(req.headers['authorization'], body);
    }
}
