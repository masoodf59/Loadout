import React, { createContext, useContext, useState } from "react";

export interface Category {
  id: number;
  name: string;
  [key: string]: any; 
}

interface CategoryContextType {
  selectedCategoryData: Category | null;
  setSelectedCategory: (category: Category | null) => void;
  isFeaturedFilter: boolean;
  setFeaturedFilter: (featured: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  clearSearchStates: () => void; 
}

const CategoryContext = createContext<CategoryContextType | undefined>(
  undefined
);

export const CategoryProvider: React.FC<{ children: any }> = ({ children }) => {
  const [selectedCategoryData, setSelectedCategory] = useState<Category | null>(
    null
  );
  const [isFeaturedFilter, setFeaturedFilter] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");

  const clearSearchStates = () => {
    setSearchQuery("");
    setSelectedCategory(null);
    setFeaturedFilter(false);
  };

  return (
    <CategoryContext.Provider
      value={{ 
        selectedCategoryData, 
        setSelectedCategory, 
        isFeaturedFilter, 
        setFeaturedFilter, 
        searchQuery, 
        setSearchQuery,
        clearSearchStates 
      }}
    >
      {children}
    </CategoryContext.Provider>
  );
};

export const useCategory = (): CategoryContextType => {
  const context = useContext(CategoryContext);
  if (!context) {
    throw new Error("useCategory must be used within a CategoryProvider");
  }
  return context;
};