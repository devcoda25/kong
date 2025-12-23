import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../providers/EvmarkClient';

@Injectable()
export class CreateListingService {
    constructor(private readonly client: EvmarkClient) { }

    async execute(auth: string, data: any) {
        return this.client.post('/internal/catalog/listing', data, {
            headers: { Authorization: auth },
        });
    }
}
