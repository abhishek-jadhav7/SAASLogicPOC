import { Request } from 'express';
import { appError, resultResponse } from '../../utils/response';
import { Helper } from '../../utils/helper';

class CustomerPlansController {
    async getAllPlans(req: Request): Promise<any> {
    try {
        const { productsId } = req.params;
        const { countryISOCode, includeAdminPlans } = req.query;

        const token = await Helper.getSaaslogicToken();
        console.log(token);

        const response = await fetch(
            `https://api-sandbox.saaslogic.io/v1/products/${productsId}/plans?countryISOCode=${countryISOCode}&includeAdminPlans=${includeAdminPlans}`,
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

        return new resultResponse(200, "Plans retrieved successfully", data);

    } catch (err: any) {
        throw new appError(500, err.message);
    }
}
}

export const PlansController = new CustomerPlansController()