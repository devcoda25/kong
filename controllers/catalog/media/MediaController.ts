import { Controller, Post, Get, Body, Req, Query } from '@nestjs/common';
import { AddMediaService } from '../../../services/catalog/media/AddMediaService';
import { GetMediaService } from '../../../services/catalog/media/GetMediaService';
import { Request } from 'express';

@Controller('catalog/media')
export class MediaController {
    constructor(
        private addService: AddMediaService,
        private getService: GetMediaService
    ) { }

    @Post()
    async add(@Req() req: Request, @Body() body: any) {
        return this.addService.execute(req.headers['authorization'], body);
    }

    @Get()
    async get(@Req() req: Request, @Query() query: any) {
        return this.getService.execute(req.headers['authorization'], query);
    }
}
