import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../../providers/EvmarkClient';
import { Request } from 'express';

@Injectable()
export class GetTemplatesService {
    constructor(private readonly client: EvmarkClient) { }

    async execute(token: string, query: any) {
        const qs = new URLSearchParams(query).toString();
        return this.client.proxy(`internal/catalog/templates?${qs}`, 'GET', null, token);
    }
}
