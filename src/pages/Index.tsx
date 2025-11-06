import { useState } from "react";
import { ChevronLeft, ChevronDown } from "lucide-react";
import Header from "@/components/Header";
import FilterSidebar from "@/components/FilterSidebar";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";
import { mockProducts } from "@/data/mockProducts";

const Index = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(true);
  const [sortBy, setSortBy] = useState("recommended");
  const [isSortDropdownOpen, setIsSortDropdownOpen] = useState(false);

  return (
    <div className="page-wrapper">
      <Header />
      
      <main className="main-content">
        <div className="container">
          {/* Page Header */}
          <div className="page-header">
            <h1>DISCOVER OUR PRODUCTS</h1>
            <p>
              Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus scelerisque. 
              Dolor integer scelerisque nibh amet mi ut elementum dolor.
            </p>
          </div>

          {/* Filter Toggle and Sort */}
          <div className="filter-bar">
            <div className="filter-bar-left">
              <span>3425 ITEMS</span>
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="filter-toggle"
              >
                <ChevronLeft
                  className={isFilterOpen ? "" : "rotated"}
                />
                {isFilterOpen ? "HIDE FILTER" : "SHOW FILTER"}
              </button>
            </div>

            <div className="sort-dropdown-wrapper">
              <button 
                className="sort-button"
                onClick={() => setIsSortDropdownOpen(!isSortDropdownOpen)}
              >
                {sortBy === "recommended" && "RECOMMENDED"}
                {sortBy === "newest" && "NEWEST FIRST"}
                {sortBy === "popular" && "POPULAR"}
                {sortBy === "price-high" && "PRICE - HIGH TO LOW"}
                {sortBy === "price-low" && "PRICE - LOW TO HIGH"}
                <ChevronDown />
              </button>
              
              {isSortDropdownOpen && (
                <div className="sort-dropdown">
                  <button 
                    className={`sort-dropdown-item ${sortBy === "recommended" ? "active" : ""}`}
                    onClick={() => { setSortBy("recommended"); setIsSortDropdownOpen(false); }}
                  >
                    ✓ RECOMMENDED
                  </button>
                  <button 
                    className={`sort-dropdown-item ${sortBy === "newest" ? "active" : ""}`}
                    onClick={() => { setSortBy("newest"); setIsSortDropdownOpen(false); }}
                  >
                    {sortBy === "newest" ? "✓ " : ""}NEWEST FIRST
                  </button>
                  <button 
                    className={`sort-dropdown-item ${sortBy === "popular" ? "active" : ""}`}
                    onClick={() => { setSortBy("popular"); setIsSortDropdownOpen(false); }}
                  >
                    {sortBy === "popular" ? "✓ " : ""}POPULAR
                  </button>
                  <button 
                    className="sort-dropdown-item"
                    onClick={() => { setSortBy("price-high"); setIsSortDropdownOpen(false); }}
                  >
                    {sortBy === "price-high" ? "✓ " : ""}PRICE - HIGH TO LOW
                  </button>
                  <button 
                    className="sort-dropdown-item"
                    onClick={() => { setSortBy("price-low"); setIsSortDropdownOpen(false); }}
                  >
                    {sortBy === "price-low" ? "✓ " : ""}PRICE - LOW TO HIGH
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Main Content */}
          <div className="content-layout">
            <FilterSidebar isOpen={isFilterOpen} />

            {/* Product Grid */}
            <div className="product-grid">
              {mockProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
