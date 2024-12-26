import toast from "react-hot-toast"

export async function makePostRequest(
  setLoading,
  endpoint,
  data,
  resourceName,
  reset,
  method = "POST"
) {
  try {
    setLoading(true)
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL
    const response = await fetch(`${baseUrl}/${endpoint}`, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data)
    })

    if (response.ok) {
      reset(); // Reset the form on success
    } else {
      const errorMsg =
        response.status === 409
          ? "Something went wrong"
          : "Something went wrong";
      toast.error(errorMsg);
    }
  } catch (error) {
    console.error(`Error ${method === "PUT" ? "updating" : "creating"} ${resourceName}:`, error);
    toast.error(`Failed to ${method === "PUT" ? "update" : "create"} ${resourceName}. Please try again.`);
  } finally {
    setLoading(false);
  }
}