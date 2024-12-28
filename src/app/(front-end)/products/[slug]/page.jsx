import Heading from "@/components/backoffice/Heading"
import Breadcrumbs from "@/components/backoffice/Breadcrumbs"
import ProductDetail from "@/components/frontend/ProductDetail"
import { getData } from "@/lib/getData";

export default async function page(context) {

  let product;
  try {
    const { slug } = await context.params;
    product = await getData(`products/${slug}`)
  } catch (error) {
    
  }
  
  return (
    <>
      <div className="dosis flex items-center justify-between py-4 bg-blue-200 dark:bg-blue-900">
        <Heading title="Product Detail" className="px-4 md:text-sm" textColor="text-gray-800" />
        <Breadcrumbs px="px-4" className="mt-0" textColor="text-blue-800 dark:text-blue-300"/>
      </div>
      <div className="bg-white dark:custom-gray-800 dark:text-blue-100">
      <ProductDetail product={product}/>
      </div>
    </>
  );
}