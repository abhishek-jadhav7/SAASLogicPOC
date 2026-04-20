import { Request } from 'express';
import { appError, resultResponse } from '../../utils/response';
import { Helper } from '../../utils/helper';

class ClientUserController {
    async getAllClients(req: Request): Promise<any> {
        try {
            const token = await Helper.getSaaslogicToken();

            const response = await fetch(
                'https://api-sandbox.saaslogic.io/v1/customers',
                {
                    method: "GET",
                    headers: {
                        "Accept": "application/json",
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    }
                }
            );

            if (!response.ok) {
                const text = await response.text();
                throw new Error(text);
            }

            const data = await response.json();

            return new resultResponse(200, "Clients retrieved successfully", data);

        } catch (err: any) {
            throw new appError(500, err.message);
        }
    }

    async createClients(req: Request): Promise<any> {
        try {
            const { customerName, customerType, isTaxExempted, contacts, customerId, exemptionReasonCode, exemptionNumber, addresses } = req.body;
            const clientData = {
                customerName,
                customerType,
                isTaxExempted,
                contacts,
                customerId,
                exemptionReasonCode,
                exemptionNumber,
                addresses
            }

            const token = await Helper.getSaaslogicToken();

            const response = await fetch(
                "https://api-sandbox.saaslogic.io/v1/customers",
                {
                    method: "POST",
                    headers: {
                        "Accept": "application/json",
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                    body: JSON.stringify(clientData)
                }
            );

            if (!response.ok) {
                const text = await response.text();
                throw new Error(text);
            }

            const data = await response.json();

            return new resultResponse(201, "Customer created successfully", data);

        } catch (err: any) {
            throw new appError(500, err.message);
        }
    }

    async deleteSingleClient(req: Request): Promise<any> {
        try {
            const { customerId } = req.params;
            const token = await Helper.getSaaslogicToken();

            const response = await fetch(
                `https://api-sandbox.saaslogic.io/v1/customers/${customerId}`,
                {
                    method: "DELETE",
                    headers: {
                        "Accept": "application/json",
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    }
                }
            );

            if (!response.ok) {
                const text = await response.text();
                throw new Error(text);
            }

            return new resultResponse(200, "Clients deleted successfully");

        } catch (err: any) {
            throw new appError(500, err.message);
        }
    }
}

export const ClientController = new ClientUserController()