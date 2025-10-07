const API_BASE_URL =
  import.meta.env.MODE === "development"
    ? "http://localhost/Login.php"                  // when running on XAMPP
    : "https://autopayroll.finance/api";      // live site

export default API_BASE_URL;

import API_BASE_URL from "./config";
import axios from "axios";

axios.post(`${API_BASE_URL}/Login.php`, { username, password })
  .then(res => console.log(res.data))
  .catch(err => console.error(err));
