
import axiosInstance from "./index.js"

export const productApi = {
    getAllProducts: async () => {
        const response = await axiosInstance.get("/api/products"); // Endpoint
        return response.data;
    },
    getProductById: async (id) => {
        const response = await axiosInstance.get(`/api/products/${id}`);
        return response.data;
    },
    createProduct: async (product) => {
        const response = await axiosInstance.post("/api/products", product);
        return response.data;
    },
    updateProduct: async (id, product) => {
        const response = await axiosInstance.put(`/api/products/${id}`, product);
        return response.data;
    },
    deleteProduct: async (id) => {
        const response = await axiosInstance.delete(`/api/products/${id}`);
        return response.data;
    }
}


// Export là xuất khẩu
// Import là nhập khẩu