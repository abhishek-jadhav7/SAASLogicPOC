

class HelperFunction {
    async getSaaslogicToken(): Promise<string> {
        const response = await fetch("http://localhost:5001/api/admin/admin-auth");

        if (!response.ok) {
            throw new Error("Failed to fetch auth token");
        }

        const data = await response.json();

        return data.data.saasLogicToken.token;
    }
}

export const Helper = new HelperFunction();