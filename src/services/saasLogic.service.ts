// services/saaslogic.service.js
import express from "express";
import dotenv from "dotenv";
dotenv.config();

const BASE_URL = process.env.SAASLOGIC_BASE_URL;
const API_KEY = process.env.SAASLOGIC_API_KEY;

// Create Subscription
class SaasLogicService {
    async createSubscription(data:any): Promise<any> {
        try {
            const response = await fetch(`${BASE_URL}/subscriptions`, {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${API_KEY}`,
                    'Content-Type': 'application/json',
                    Accept: 'application/json'
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(JSON.stringify(result));
            }

            return result;

        } catch (error) {
            throw error;
        }
    }

}

export const saasLogicService = new SaasLogicService();