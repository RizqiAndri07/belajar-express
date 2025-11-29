export interface ICreateProduct {
  name: string;
  description: string;
  image: string;
  price: number;
}

export interface IUpdateProduct {
  name?: string;
  description?: string;
  image?: string;
  price?: number;
}
