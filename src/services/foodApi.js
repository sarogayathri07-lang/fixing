import axios from "axios";

export const getFoodNutrition = async (foodName) => {
  const res = await axios.get(
    "https://world.openfoodfacts.org/cgi/search.pl",
    {
      params: {
        search_terms: foodName,
        search_simple: 1,
        action: "process",
        json: 1,
      },
    }
  );

  return res.data.products?.[0] || null;
};
