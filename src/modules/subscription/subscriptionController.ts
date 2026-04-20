import { Request } from 'express';
import { appError, resultResponse } from '../../utils/response';
import { Helper } from '../../utils/helper';

class SubscriptionControllerClass {
    async createSubscription(req: Request): Promise<any> {
    try {
        const {customerId, productId, customerAddressId, planId, billingFrequencyId,subscriptionId,subscriptionStartDate,billingCycleStartDate,isAutoRenewEnabled,subscriptionAttributes,resourceQuantities,addons,isTrial,couponCode,isGenerateInvoiceForCurrentCycle} = req.body;
        const subscriptionData = {
            customerId,
            productId,
            customerAddressId,
            planId,
            billingFrequencyId,
            subscriptionId,
            subscriptionStartDate,
            billingCycleStartDate,
            isAutoRenewEnabled,
            subscriptionAttributes,
            resourceQuantities,
            addons,
            isTrial,
            couponCode,
            isGenerateInvoiceForCurrentCycle
        }

        const token = await Helper.getSaaslogicToken();

        const response = await fetch(
            "https://api-sandbox.saaslogic.io/v1/subscriptions",
            {
                method: "POST",
                headers: {
                    "Accept": "application/json",
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(subscriptionData)
            }
        );

        if (!response.ok) {
            const text = await response.text();
            throw new Error(text);
        }

        let data;
        try {
            data = await response.json();
        } catch {
            data = await response.text();
        }
        console.log(data);

        return new resultResponse(200, "Subscription created successfully", data);

    } catch (err: any) {
        throw new appError(500, err.message);
    }
}
}

export const SubscriptionController = new SubscriptionControllerClass()