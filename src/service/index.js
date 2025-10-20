import axios from "axios";

// const BASE_URL = "https://dummyjson.com";
const BASE_URL = import.meta.env.VITE_API_URL; // lấy biến môi trường từ file .env

const axiosInstance = axios.create({
  baseURL: BASE_URL, // mọi request sẽ có tiền tố là BASE_URL
  withCredentials: false, // gui cookie khi request kèm theo với request
  headers: {
    Accept: "application/json", // chấp nhận kiểu dữ liệu json
    "Content-Type": "application/json",
  },
});

export default axiosInstance;

// Axios là một thư viện javascript dùng để thực hiện các yêu cầu HTTP từ trình duyệt hoặc Node.js.
// Axios cung cấp một API đơn giản và dễ sử dụng để gửi các yêu cầu HTTP như GET, POST, PUT, DELETE, v.v.
// Axios hỗ trợ Promise, giúp xử lý các yêu cầu bất đồng bộ trở nên dễ dàng hơn.
// Axios có thể được sử dụng để giao tiếp với các API RESTful, lấy dữ liệu từ máy chủ, gửi dữ liệu lên máy chủ, v.v.

// cors là gì?
// CORS (Cross-Origin Resource Sharing) là một cơ chế bảo mật được sử dụng bởi các trình duyệt web để kiểm soát việc chia sẻ tài nguyên giữa các nguồn khác nhau (origins).
// Một "origin" được định nghĩa bởi sự kết hợp của giao thức (protocol), tên miền (domain), và cổng (port).
// Ví dụ: https://example.com:443 và http://example.com:80 là hai origin khác nhau do sự khác biệt về giao thức và cổng.
