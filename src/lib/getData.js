export async function getData(endpoint) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL
  const url = `${baseUrl}/api/${endpoint}`; // Ensure this URL is correct.
  try {
    const response = await fetch(url, { method: "GET" });

    if (!response.ok) {
      throw new Error(`Failed to fetch ${endpoint}: ${response.statusText}`);
    }

    // Check for empty response
    const text = await response.text();
    if (!text) {
      throw new Error(`No data retrieved from ${endpoint}`);
    }

    return JSON.parse(text);
  } catch (error) {
    console.log(`Error fetching ${endpoint}:`, error.message);
    throw error;
  }
}