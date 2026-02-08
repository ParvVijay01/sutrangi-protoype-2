
export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  image: string;
  detailImage?: string;
  price: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
}
