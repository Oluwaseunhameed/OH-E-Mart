import { getData } from "@/lib/getData";
import { shuffleArray, getAverageRating, getStarDisplay } from "@/lib/utils";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import MainSlider from "@/components/frontend/MainSlider";
import RecommendationFilter from "@/components/frontend/RecommendationFilter";
import MarketSummaryCard from "@/components/frontend/MarketSummaryCard";
import CategorySlider from "@/components/frontend/CategorySlider";
import VendorSummaryCard from "@/components/frontend/VendorSummaryCard";
import PromoCard from "@/components/frontend/PromoCard";
import ProductCard from "@/components/frontend/ProductCard";
import BlogCard from "@/components/frontend/BlogCard";
import NewsletterBanner from "@/components/frontend/NewsletterBanner";

// Helper functions outside the main component for better readability
const transformCategories = (categories) =>
  categories.map(({ title, products, imageUrl, slug }) => ({
    name: title,
    products: `${products?.length || 0} Products`,
    image: imageUrl,
    href: `/categories/${slug}`,
  }));

const transformVendors = (vendors) =>
  vendors.map((vendor) => {
    const productImages = vendor.products
      .map((product) => product.product.imageUrls?.[0])
      .filter(Boolean)
      .slice(0, 4);

    return {
      name: vendor.name,
      products: vendor.products.length,
      sales: vendor.products.reduce((total, product) => total + (product.product.orderItems?.length || 0), 0),
      rating: Math.floor(Math.random() * 5) + 1, // Placeholder rating logic
      logo: vendor.logoImageUrl,
      slug:vendor.slug,
      items: productImages,
    };
  });

const transformProducts = (products) =>
  products.map((product) => {
    const { productPriceBfDisc, productSalePriceDisc, imageUrls, reviews = [] } = product;
    const discount =
      productPriceBfDisc && productSalePriceDisc
        ? `${Math.round(((productPriceBfDisc - productSalePriceDisc) / productPriceBfDisc) * 100)}%`
        : "0%";
    const averageRating = getAverageRating(reviews);
    const starDisplay = getStarDisplay(averageRating);

    return {
      id: product.id,
      slug: product.slug,
      name: product.productTitle,
      price: parseFloat(productSalePriceDisc),
      originalPrice: parseFloat(productPriceBfDisc),
      discount,
      images: imageUrls || [],
      rating: starDisplay,
      totalReviews: reviews.length || undefined,
      colors: product.colorSize?.colors.map((color) => `bg-${color.toLowerCase()}-300`) || [],
      sizes: product.colorSize ? ["S", "M", "L", "XL"] : [],
      stockQuantity: product.stockQuantity,
      stockStatus: product.stockStatus,
    };
  });

export default async function Home() {
  const [categoriesData, vendorsData, productsData, blogsData, bannersData, session] = await Promise.all([
    getData("categories"),
    getData("vendors"),
    getData("products"),
    getData("blogs"),
    getData("banners"),
    getServerSession(authOptions),
  ]);

  // Check for missing data
  if (!categoriesData || !vendorsData || !productsData || !blogsData || !bannersData) {
    console.error("Error: Some data failed to load");
    return <div>Failed to load data. Please try again later.</div>;
  }

  // Transform data after successful fetch
  const categorySummary = transformCategories(categoriesData?.data || []);
  const vendorSummary = transformVendors(vendorsData || []);
  const productSummary = shuffleArray(transformProducts(productsData?.products || []));
  const blogSummary = blogsData?.data?.slice(0, 4) || [];

  return (
    <div className="bg-white dark:bg-custom-gray-800">
      {/* Main Slider */}
      {bannersData && <MainSlider banners={bannersData} />}

      {/* Category Slider */}
      <CategorySlider categories={categorySummary} />

      {/* Top Markets Section */}
      <RecommendationFilter heading="Top Markets" description="View All" url="/markets" />
      <MarketSummaryCard />

      {/* Top Vendors Section */}
      <RecommendationFilter heading="Top Vendors" description="View All" url="/vendors" />
      <VendorSummaryCard vendors={vendorSummary} />

      {/* Promotions Section */}
      <PromoCard />

      {/* Featured Products Section */}
      <RecommendationFilter heading="Featured Products" description="View All" url="/products" />
      <ProductCard products={productSummary.slice(0, 20)} />

      {/* Latest Blogs Section */}
      <RecommendationFilter heading="Latest Blogs" description="View All" url="/blog" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
        {blogSummary.map((blog) => (
          <BlogCard
            key={blog.id}
            id={blog.id}
            slug={blog.slug}
            imageUrl={blog.imageUrl}
            title={blog.title}
            author={blog.author} // Assuming 'author' has the name property
            createdAt={blog.createdAt}
            description={blog.description}
          />
        ))}
      </div>

      {/* Newsletter Banner */}
      <NewsletterBanner />
    </div>
  );
}
