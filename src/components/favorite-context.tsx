"use client";

import * as React from "react";

type FavoriteContextType = {
  favoriteProductIds: string[];
  toggleFavorite: (productId: string) => boolean;
  isFavorite: (productId: string) => boolean;
  removeFavorite: (productId: string) => void;
  isLoaded: boolean;
};

const FavoriteContext = React.createContext<FavoriteContextType | undefined>(
  undefined
);

export function FavoriteProvider({ children }: { children: React.ReactNode }) {
  const [favoriteProductIds, setFavoriteProductIds] = React.useState<string[]>(
    []
  );
  const [isLoaded, setIsLoaded] = React.useState(false);

  React.useEffect(() => {
    try {
      const storedFavorites = localStorage.getItem("favoriteProductIds");

      if (storedFavorites) {
        setFavoriteProductIds(JSON.parse(storedFavorites));
      }
    } catch (error) {
      console.error("Failed to parse favorite products:", error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  React.useEffect(() => {
    if (!isLoaded) return;

    localStorage.setItem(
      "favoriteProductIds",
      JSON.stringify(favoriteProductIds)
    );
  }, [favoriteProductIds, isLoaded]);

  const toggleFavorite = React.useCallback(
    (productId: string) => {
      const nextIsFavorite = !favoriteProductIds.includes(productId);

      setFavoriteProductIds((current) => {
        if (current.includes(productId)) {
          return current.filter((id) => id !== productId);
        }

        return [...current, productId];
      });

      return nextIsFavorite;
    },
    [favoriteProductIds]
  );

  const isFavorite = React.useCallback(
    (productId: string) => favoriteProductIds.includes(productId),
    [favoriteProductIds]
  );

  const removeFavorite = React.useCallback((productId: string) => {
    setFavoriteProductIds((current) =>
      current.filter((id) => id !== productId)
    );
  }, []);

  return (
    <FavoriteContext.Provider
      value={{
        favoriteProductIds,
        toggleFavorite,
        isFavorite,
        removeFavorite,
        isLoaded,
      }}
    >
      {children}
    </FavoriteContext.Provider>
  );
}

export function useFavorites() {
  const context = React.useContext(FavoriteContext);

  if (!context) {
    throw new Error("useFavorites must be used within a FavoriteProvider");
  }

  return context;
}
