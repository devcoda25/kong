import { Injectable, InternalServerErrorException } from '@nestjs/common';
import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';

@Injectable()
export class EvmarkClient {
    private client: AxiosInstance;

    constructor() {
        const baseURL = process.env.API_BASE_URL || 'http://localhost:3000'; // Default to localhost for local dev
        this.client = axios.create({
            baseURL,
            headers: {
                'Content-Type': 'application/json',
            },
        });
    }

    async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
        try {
            const response = await this.client.get<T>(url, config);
            return response.data;
        } catch (error) {
            this.handleError(error);
        }
    }

    async post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
        try {
            const response = await this.client.post<T>(url, data, config);
            return response.data;
        } catch (error) {
            this.handleError(error);
        }
    }

    async patch<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
        try {
            const response = await this.client.patch<T>(url, data, config);
            return response.data;
        } catch (error) {
            this.handleError(error);
        }
    }

    async put<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
        try {
            const response = await this.client.put<T>(url, data, config);
            return response.data;
        } catch (error) {
            this.handleError(error);
        }
    }

    async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
        try {
            const response = await this.client.delete<T>(url, config);
            return response.data;
        } catch (error) {
            this.handleError(error);
        }
    }

    async proxy<T>(url: string, method: string, data?: any, token?: string): Promise<T> {
        const config: AxiosRequestConfig = {};
        if (token) {
            config.headers = { Authorization: token };
        }

        try {
            const response = await this.client.request<T>({
                url,
                method,
                data,
                ...config
            });
            return response.data;
        } catch (error) {
            this.handleError(error);
        }
    }

    private handleError(error: any) {
        if (error.response) {
            // Forward the error from the backend if possible, or throw a standard exception
            throw error.response.data || new InternalServerErrorException('Backend Error');
        }
        throw new InternalServerErrorException('Gateway to Backend Connection Failed');
    }
}
