
import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../providers/EvmarkClient';

@Injectable()
export class SearchService {
    constructor(private readonly client: EvmarkClient) { }

    async search(auth: string, body: any) {
        return this.client.post('/catalog/search', body, {
            headers: { Authorization: auth },
        });
    }
}
