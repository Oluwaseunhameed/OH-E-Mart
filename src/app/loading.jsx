import Spinner from "@/components/frontend/Spinner";

export default async function Loading() {
  return (
    <div className="bg-white dark:bg-custom-gray-800 flex items-center justify-center h-screen">
      <Spinner />
    </div>
  )
}
