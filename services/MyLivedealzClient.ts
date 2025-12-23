// Client for MyLivedealz-bk Microservice
import axios from 'axios';

const MY_LIVEDEALZ_URL = process.env.MY_LIVEDEALZ_URL || 'http://localhost:3001';

export class MyLivedealzClient {
    private static instance: MyLivedealzClient;
    private client;

    private constructor() {
        this.client = axios.create({
            baseURL: MY_LIVEDEALZ_URL,
            timeout: 5000,
        });
    }

    public static getInstance(): MyLivedealzClient {
        if (!MyLivedealzClient.instance) {
            MyLivedealzClient.instance = new MyLivedealzClient();
        }
        return MyLivedealzClient.instance;
    }

    // Live Session Methods
    async getLiveSession(id: string) {
        try {
            const response = await this.client.get(`/live/sessions/${id}`);
            return response.data;
        } catch (error) {
            console.error(`Error fetching live session ${id}:`, error);
            throw error;
        }
    }

    async createLiveSession(data: any) {
        try {
            const response = await this.client.post('/live/sessions', data);
            return response.data;
        } catch (error) {
            console.error(`Error creating live session:`, error);
            throw error;
        }
    }

    // Socket/Realtime metadata if needed
    getSocketUrl() {
        return `${MY_LIVEDEALZ_URL}/live`; // Namespace
    }
}
