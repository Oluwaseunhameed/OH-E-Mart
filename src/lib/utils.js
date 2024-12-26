import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"
import { getData } from "@/lib/getData";
import {
  FiUser,
  FiShoppingCart,
  FiMail,
  FiStar,
  FiGift,
  FiHeart,
  FiMapPin,
  FiLogOut,
} from "react-icons/fi";

export const navItems = [
  { label: "My Account", icon: FiUser },
  { label: "Orders", icon: FiShoppingCart },
  { label: "Inbox", icon: FiMail },
  { label: "Pending Review", icon: FiStar },
  { label: "Coupon", icon: FiGift },
  { label: "My Wishlist", icon: FiHeart },
  { label: "Address Book", icon: FiMapPin },
  { label: "Logout", icon: FiLogOut },
];


export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function generateSlug(title) {
  return title
    .toLowerCase()                   // Convert to lowercase
    .trim()                           // Remove leading and trailing spaces
    .replace(/\s+/g, '-')             // Replace spaces with hyphens
    .replace(/[^\w\-]+/g, '')         // Remove any non-alphanumeric characters except hyphens
    .replace(/--+/g, '-')             // Replace multiple hyphens with a single one
    .replace(/^-+/, '')               // Remove hyphen from the start
    .replace(/-+$/, '');              // Remove hyphen from the end
}

export function generateCouponCode(couponTitle, expiryDate) {
  // Step 1: Sanitize and format the coupon title
  const sanitizedTitle = couponTitle
    .toUpperCase() // Convert to uppercase
    .replace(/[^A-Z0-9]/g, '') // Remove special characters and spaces
    .slice(0, 8); // Limit to 8 characters
  
  // Step 2: Format the expiry date
  const formattedDate = new Date(expiryDate)
    .toISOString() // Convert to ISO format
    .slice(2, 10) // Extract "YY-MM-DD" part
    .replace(/-/g, ''); // Remove dashes (YYMMDD)
  
  // Step 3: Generate a random alphanumeric string
  const randomString = Math.random().toString(36).substring(2, 6).toUpperCase();

  // Step 4: Combine components to form the coupon code
  return `${sanitizedTitle}-${formattedDate}-${randomString}`;
}

export function generateIsoFormattedDate(date) {
  const dateObject = new Date(date)
  return dateObject.toISOString()
}


export function getTailwindColor(colorClass) {
  const tailwindColors = {
    "bg-purple-300": "#d6bbfc",
    "bg-green-300": "#86efac",
    "bg-cyan-300": "#67e8f9",
    "bg-blue-300": "#93c5fd",
    "bg-pink-300": "#f9a8d4",
    "bg-yellow-300": "#fde047",
    "bg-red-300": "#fca5a5",
  };
  return tailwindColors[colorClass] || "#fff"; // Default fallback
};

// Reusable function to extract selected IDs from a specific field in formFields
export function extractSelectedIds (formFields, fieldName, data) {
  const field = formFields.find((field) => field.name === fieldName);
  if (!field || !Array.isArray(data[fieldName])) return [];
  const options = field.options;
  return data[fieldName].map((selectedValue) => {
    const matchedOption = options.find((option) => option.value === selectedValue);
    return matchedOption?.id; // Return the id of the selected option
  });
};

export function generateOrderNumber() {
  const prefix = "Ord";
  const timestamp = Date.now().toString(); // Current timestamp in milliseconds
  const randomString = Math.random().toString(36).substring(2, 8).toUpperCase(); // Random alphanumeric string
  return `${prefix}${timestamp}${randomString}`;
}

export function cleanArray(arr) {
  // Filter out null and undefined values
  const cleanedArr = arr.filter(item => item !== null && item !== undefined);
  // Return an empty array if all values were null or undefined, otherwise return the cleaned array
  return cleanedArr.length === 0 ? [] : cleanedArr;
}

export function filterObjectProperties(array, keysToInclude) {
  return array.map(item => {
    return keysToInclude.reduce((filteredObj, key) => {
      if (item.hasOwnProperty(key)) {
        filteredObj[key] = item[key];
      }
      return filteredObj;
    }, {});
  });
}

export function generateRandomColor () {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
};

export function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    // Generate a random index
    const randomIndex = Math.floor(Math.random() * (i + 1));

    // Swap the elements at the current index and the random index
    [array[i], array[randomIndex]] = [array[randomIndex], array[i]];
  }
  return array;
}

export function convertIsoDateToNormal(date) {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

export async function fetchCategories(page) {
  const endpoint = `categories?page=${page}`;
  try {
    const categoriesData = await getData(endpoint);
    return categoriesData;
  } catch (error) {
    console.error(`Failed to fetch categories for page ${page}:`, error.message);
    return null; // Return null to continue with the next page, or you can decide to throw an error if needed
  }
}

export function formatDate(date = new Date()) {
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function getStarDisplay(averageRating) {
  const fullStars = Math.floor(averageRating);
  // const halfStar = averageRating % 1 >= 0.5 ? 1 : 0;
  // const emptyStars = 5 - fullStars - halfStar;

  return "★".repeat(fullStars) + "☆".repeat(5 - fullStars); // Full stars and empty stars
};

export const formatPrice = (price) => {
  return `\u20A6${Number(price).toLocaleString()}`;
};

export function getAverageRating (reviews) {
  const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
  return (totalRating / reviews.length).toFixed(1); // Round to 1 decimal place
};

export function formatKey(key) {
  // Split the string by underscores
  const words = key.split('_');

  // Capitalize the first letter of each word and join them with a space
  return words
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}
