import { Injectable } from '@nestjs/common';
import { LivedealzClient } from '../../providers/LivedealzClient';

@Injectable()
export class LiveSessionService {
    constructor(private readonly client: LivedealzClient) { }

    async getUpcoming(auth: string, limit = 10) {
        return this.client.get(`/live/sessions/upcoming?limit=${limit}`, {
            headers: { Authorization: auth },
        });
    }

    async getActive(auth: string) {
        return this.client.get('/live/sessions/active', {
            headers: { Authorization: auth },
        });
    }

    async getById(auth: string, id: string) {
        return this.client.get(`/live/sessions/${id}`, {
            headers: { Authorization: auth },
        });
    }

    async rsvp(auth: string, id: string, body: any) {
        return this.client.post(`/live/sessions/${id}/rsvp`, body, {
            headers: { Authorization: auth },
        });
    }

    async askQuestion(auth: string, id: string, body: any) {
        return this.client.post(`/live/sessions/${id}/question`, body, {
            headers: { Authorization: auth },
        });
    }

    async start(auth: string, id: string) {
        return this.client.post(`/live/sessions/${id}/start`, {}, {
            headers: { Authorization: auth },
        });
    }

    async end(auth: string, id: string) {
        return this.client.post(`/live/sessions/${id}/end`, {}, {
            headers: { Authorization: auth },
        });
    }
}
