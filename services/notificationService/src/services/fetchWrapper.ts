import axios from "axios";

export const fetchWrapper = {
  get,
};
function generateHeaders() {
  return {
    Authorization: `Bearer ${process.env.INTERNAL_SECRET}`,
    "Content-Type": "application/json",
    Accept: "application/json",
  };
}
async function get(url: string, retryCount = 0) {
  let headers = generateHeaders();
  let response;
  try {
    response = await axios.get(url, { headers });
    if (response.status === 200) {
      return response.data;
    }
  } catch (error: any) {
    if (retryCount < 1) {
      await new Promise((r) => setTimeout(r, 500));
      return get(url, retryCount + 1);
    }
    throw new Error(error.message);
  }
}
