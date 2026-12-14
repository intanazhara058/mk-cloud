cat << 'EOF' > frontend/src/services/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "mk-cloud-kv0wbuwbg-intan-azhara.vercel.app"
});

export default api;
EOF
