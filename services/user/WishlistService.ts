
import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../providers/EvmarkClient';

@Injectable()
export class WishlistService {
    constructor(private readonly client: EvmarkClient) { }

    async addItem(auth: string, userId: string, payload: any) {
        return this.client.post('/user/wishlist', { ...payload, userId }, { headers: { Authorization: auth } });
    }

    async removeItem(auth: string, userId: string, itemId: string) {
        return this.client.delete('/user/wishlist', {
            data: { userId, itemId },
            headers: { Authorization: auth }
        });
    }

    async removeByTarget(auth: string, userId: string, payload: any) {
        return this.client.delete('/user/wishlist', {
            data: { userId, ...payload },
            headers: { Authorization: auth }
        });
    }

    async getWishlist(auth: string, userId: string) {
        return this.client.get(`/user/wishlist?userId=${userId}`, { headers: { Authorization: auth } });
    }
}
