import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../../providers/EvmarkClient';

@Injectable()
export class GetMediaService {
    constructor(private readonly client: EvmarkClient) { }

    async execute(token: string, query: any) {
        const qs = new URLSearchParams(query).toString();
        return this.client.proxy(`internal/catalog/media?${qs}`, 'GET', null, token);
    }
}
