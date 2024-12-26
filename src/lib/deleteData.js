export async function deleteData(endpoint) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL
  const url = `${baseUrl}/api/${endpoint}`; // Ensure this URL is correct.
  try {
    const response = await fetch(url, { method: "DELETE" });

    if (!response.ok) {
      throw new Error(`Failed to delete ${endpoint}: ${response.statusText}`);
    }

    // Check for empty response
    const text = await response.text();
    if (!text) {
      throw new Error(`No data deleted from ${endpoint}`);
    }

    return JSON.parse(text);
  } catch (error) {
    console.log(`Error deleting ${endpoint}:`, error.message);
    throw error;
  }
}