import { Controller, Post, Get, Body, Req, Query } from '@nestjs/common';
import { CreateTemplateService } from '../../../services/catalog/templates/CreateTemplateService';
import { GetTemplatesService } from '../../../services/catalog/templates/GetTemplatesService';
import { Request } from 'express';

@Controller('catalog/templates')
export class TemplatesController {
    constructor(
        private createService: CreateTemplateService,
        private getService: GetTemplatesService
    ) { }

    @Post()
    async create(@Req() req: Request, @Body() body: any) {
        return this.createService.execute(req.headers['authorization'], body);
    }

    @Get()
    async get(@Req() req: Request, @Query() query: any) {
        return this.getService.execute(req.headers['authorization'], query);
    }
}
