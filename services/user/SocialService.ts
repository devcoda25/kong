
import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../providers/EvmarkClient';

@Injectable()
export class SocialService {
    constructor(private readonly client: EvmarkClient) { }

    async followCreator(auth: string, userId: string, targetId: string) {
        return this.client.post('/user/follow', { userId, targetId, type: 'creator' }, { headers: { Authorization: auth } });
    }

    async unfollowCreator(auth: string, userId: string, targetId: string) {
        return this.client.post('/user/unfollow', { userId, targetId, type: 'creator' }, { headers: { Authorization: auth } });
    }

    async followSeller(auth: string, userId: string, targetId: string) {
        return this.client.post('/user/follow', { userId, targetId, type: 'seller' }, { headers: { Authorization: auth } });
    }

    async unfollowSeller(auth: string, userId: string, targetId: string) {
        return this.client.post('/user/unfollow', { userId, targetId, type: 'seller' }, { headers: { Authorization: auth } });
    }

    async getFollows(auth: string, userId: string) {
        return this.client.get(`/user/follows?userId=${userId}`, { headers: { Authorization: auth } });
    }
}
