class TaxService {
    constructor() {
        this.baseUrl = "http://127.0.0.1:8081/taxmanagement/api/taxes";
    }

    async getAllTaxes() {
        const response = await fetch(this.baseUrl);
        if (!response.ok) {
            throw new Error("Failed to fetch taxes");
        }
        return await response.json();
    }

    async getTaxById(id) {
        const response = await fetch(`${this.baseUrl}/${id}`);
        if (!response.ok) {
            throw new Error("Failed to fetch tax");
        }
        return await response.json();
    }

    async createTax(tax) {
        const response = await fetch(this.baseUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(tax),
        });

        if (!response.ok) {
            const error = await response.text();
            throw new Error(error);
        }

        return await response.json(); // 🔥 RETURN CREATED TAX
    }

    async updateTax(id, tax) {
        const response = await fetch(`${this.baseUrl}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(tax),
        });

        if (!response.ok) {
            throw new Error("Failed to update tax");
        }

        return await response.json();
    }

    async deleteTax(id) {
        const response = await fetch(`${this.baseUrl}/${id}`, {
            method: "DELETE",
        });

        if (!response.ok) {
            throw new Error("Failed to delete tax");
        }
    }
}

export default new TaxService();
