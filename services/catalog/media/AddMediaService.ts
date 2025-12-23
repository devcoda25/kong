import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../../providers/EvmarkClient';

@Injectable()
export class AddMediaService {
    constructor(private readonly client: EvmarkClient) { }

    async execute(token: string, body: any) {
        return this.client.proxy('internal/catalog/media', 'POST', body, token);
    }
}
