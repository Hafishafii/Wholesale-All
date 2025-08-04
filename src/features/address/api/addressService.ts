export const saveAddressAPI = async (data: Record<string, string>) => {
  // Replace with actual backend API
  console.log('Sending to server:', data);
  return new Promise((resolve) => setTimeout(resolve, 1000));
};

// const editAddress = async () => {
//   // Make a GET request using just the endpoint (baseURL is already set in api instance)
//   // Automatically includes access token and handles refresh if needed
//   const res = await api.put("");
//   return res.data;
// };
