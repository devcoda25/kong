
import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../providers/EvmarkClient';

@Injectable()
export class StorefrontService {
    constructor(private readonly client: EvmarkClient) { }

    async getPublicProfile(slug: string) {
        return this.client.get(`/storefront/${slug}`);
    }
}
