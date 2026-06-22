import Hero from "../components/Hero";
import { useState, useEffect } from "react";
import API from "../services/api";
import Categories from "../components/Categories";
import FeaturedProducts from "../components/FeaturedProducts";
import TrendingProducts from "../components/TrendingProducts";
import Layout from "../components/Layout";

function Home() {

  return (
    <Layout>
      <Hero />
      <Categories />
      <FeaturedProducts />
      <TrendingProducts />
      
    </Layout>
  );
}

export default Home;