export type Category = {
  id: string;
  name: string;
};

export type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
};

export type ProductData = {
  categories: Category[];
  products: Product[];
};
