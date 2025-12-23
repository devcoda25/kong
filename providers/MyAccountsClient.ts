import { Injectable, InternalServerErrorException, UnauthorizedException } from '@nestjs/common';
import axios, { AxiosInstance } from 'axios';

@Injectable()
export class MyAccountsClient {
    private client: AxiosInstance;

    constructor() {
        const baseURL = process.env.MY_ACCOUNTS_URL || 'http://localhost:3002'; // Default placeholder
        this.client = axios.create({
            baseURL,
            headers: {
                'Content-Type': 'application/json',
            },
        });
    }

    async login(credentials: any) {
        try {
            const response = await this.client.post('/auth/login', credentials);
            return response.data;
        } catch (error) {
            this.handleError(error);
        }
    }

    async register(userData: any) {
        try {
            const response = await this.client.post('/auth/register', userData);
            return response.data;
        } catch (error) {
            this.handleError(error);
        }
    }

    async getProfile(token: string) {
        try {
            const response = await this.client.get('/users/profile', {
                headers: { Authorization: token }
            });
            return response.data;
        } catch (error) {
            this.handleError(error);
        }
    }

    private handleError(error: any) {
        if (error.response) {
            if (error.response.status === 401) {
                throw new UnauthorizedException(error.response.data);
            }
            throw new InternalServerErrorException(error.response.data);
        }
        throw new InternalServerErrorException('MyAccounts Connection Failed');
    }
}
