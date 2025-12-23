import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../../providers/EvmarkClient';

@Injectable()
export class CreateTemplateService {
    constructor(private readonly client: EvmarkClient) { }

    async execute(token: string, body: any) {
        return this.client.proxy('internal/catalog/templates', 'POST', body, token);
    }
}
