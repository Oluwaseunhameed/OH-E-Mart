import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import { getData } from "@/lib/getData";
import { redirect } from "next/navigation";
import WishlistCard from "@/components/frontend/WishlistCard";

export default async function Page() {
  // Fetch user session
  const session = await getServerSession(authOptions);

  // If no session, redirect to login
  if (!session) {
    redirect("/login");
  }

  // Fetch user wishlist data
  let userWishlist = [];

  try {
    const apiUrl = `wishlist/?userId=${session.user.id}`;
    userWishlist = await getData(apiUrl);
  } catch (error) {
    if (error.message.includes("Not Found")) {
      console.warn("No wishlist found for this user.");
      userWishlist = { wishlistItems: [] }; // Fallback to an empty wishlist
    } else {
      console.error("Failed to fetch user wishlist:", error.message);
      userWishlist = null;
    }
  }

  return (
    <div className="p-4">
      <div className="dosis flex items-center justify-between">
        <h1 className="text-xl font-bold mb-4 dark:text-white pt-4">My Wishlist</h1>
        <Breadcrumbs px="px-4" className="mt-0" textColor="text-blue-800 dark:text-blue-300" />
      </div>

      <div className="bg-white dark:bg-custom-gray-800">
        {userWishlist?.wishlistItems?.length > 0 ? (
          userWishlist.wishlistItems.map((wishlistItem) => {
            const product = {
              id: wishlistItem?.product?.id,
              wishlistId: wishlistItem?.id,
              userId: session?.user?.id,
              addedAt: wishlistItem?.addedAt,
              colorSize: wishlistItem?.product?.colorSize,
              productTitle: wishlistItem?.product?.productTitle,
              slug: wishlistItem?.product?.slug,
              image: wishlistItem?.product?.imageUrls[0],
              productPriceBfDisc: wishlistItem?.product?.productPriceBfDisc,
              productSalePriceDisc: wishlistItem?.product?.productSalePriceDisc,
              stockStatus: wishlistItem?.product?.stockStatus,
            };
            return <WishlistCard key={product.id} product={product} realProduct={wishlistItem?.product} />;
          })
        ) : (
          <div className="text-center py-8">
            <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-300">Your wishlist is empty!</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
              Explore products and add them to your wishlist.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
