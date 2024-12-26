"use client";

import dynamic from "next/dynamic";

const PromoCard = dynamic(() => import("@/components/frontend/PromoCard"));
const NewsletterBanner = dynamic(() => import("@/components/frontend/NewsletterBanner"));
const BlogCard = dynamic(() => import("@/components/frontend/BlogCard"));
const VendorSummaryCard = dynamic(() => import("@/components/frontend/VendorSummaryCard"));
const MarketSummaryCard = dynamic(() => import("@/components/frontend/MarketSummaryCard"));
const MainSlider = dynamic(() => import("@/components/frontend/MainSlider"));
const CategorySlider = dynamic(() => import("@/components/frontend/CategorySlider"));
const RecommendationFilter = dynamic(() => import("@/components/frontend/RecommendationFilter"));
const ProductCard = dynamic(() => import("@/components/frontend/ProductCard"));

export { PromoCard, NewsletterBanner, BlogCard, VendorSummaryCard, MarketSummaryCard, MainSlider, CategorySlider, RecommendationFilter, ProductCard  };
