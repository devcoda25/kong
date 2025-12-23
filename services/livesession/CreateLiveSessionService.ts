import { Injectable } from '@nestjs/common';
import { LivedealzClient } from '../../providers/LivedealzClient';

@Injectable()
export class CreateLiveSessionService {
    constructor(private readonly client: LivedealzClient) { }

    async execute(authorization: string, body: any) {
        return this.client.post('/live/sessions', body, {
            headers: { Authorization: authorization }
        });
    }
}
