
import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../providers/EvmarkClient';

@Injectable()
export class CartService {
    constructor(private readonly client: EvmarkClient) { }

    async validate(auth: string, items: any[]) {
        return this.client.post('/cart/validate', { items }, {
            headers: { Authorization: auth },
        });
    }
}
