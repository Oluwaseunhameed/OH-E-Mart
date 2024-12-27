export async function getData(endpoint) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  const url = `${baseUrl}/api/${endpoint}`;

  try {
    const response = await fetch(url, { method: "GET" });

    // Check if the response is not OK
    if (!response.ok) {
      console.error(`Failed to fetch ${endpoint}: ${response.status} ${response.statusText}`);
      return null; // Return null instead of throwing an error
    }

    // Parse JSON data safely
    const data = await response.json();
    if (!data) {
      console.error(`No data retrieved from ${endpoint}`);
      return null;
    }

    return data;
  } catch (error) {
    console.error(`Error fetching ${endpoint}:`, error.message);
    return null; // Return null instead of propagating the error
  }
}
