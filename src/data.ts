export type Product = {
  id: string
  name: string
  category: string
  price: number
  detail: string
  image: string
}

export type Look = {
  id: number
  name: string
  designer: string
  category: string
  image: string
  accent: string
  products: Product[]
}

const product = (id: string, name: string, category: string, price: number, detail: string, image: string): Product => ({
  id, name, category, price, detail, image,
})

export const looks: Look[] = [
  {
    id: 1, name: 'THE NEW CLASSIC', designer: 'AMARA OKAFOR', category: 'GOWNS', accent: '#a9a08c',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=88',
    products: [
      product('p11', 'Sculpted Satin Gown', 'DRESS', 680, 'Silk blend · Champagne', 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=500&q=85'),
      product('p12', 'Sculptural Cuff', 'JEWELLERY', 145, 'Gold-plated brass', 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=500&q=85'),
      product('p13', 'The Mini Frame', 'BAG', 320, 'Structured leather', 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=500&q=85'),
    ],
  },
  {
    id: 2, name: 'AFTER HOURS', designer: 'TUNDE STUDIO', category: 'SUITS', accent: '#8f9b8c',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=88',
    products: [
      product('p21', 'Midnight Tailored Set', 'SUIT', 740, 'Wool blend · Ink', 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=500&q=85'),
      product('p22', 'Contour Heel', 'SHOES', 260, 'Leather · 85mm', 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=500&q=85'),
      product('p23', 'Orbit Earrings', 'JEWELLERY', 95, 'Recycled silver', 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=500&q=85'),
    ],
  },
  {
    id: 3, name: 'SOFT POWER', designer: 'KÉMI ATELIER', category: 'DINNER',
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1000&q=88', accent: '#b7a69b',
    products: [
      product('p31', 'Draped Evening Dress', 'DRESS', 590, 'Viscose satin · Clay', 'https://images.unsplash.com/photo-1566479179817-c0c5b4b4b1e2?auto=format&fit=crop&w=500&q=85'),
      product('p32', 'Foldover Clutch', 'BAG', 210, 'Soft nappa leather', 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=500&q=85'),
      product('p33', 'Sculpture Ring', 'JEWELLERY', 120, 'Gold vermeil', 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=500&q=85'),
    ],
  },
  {
    id: 4, name: 'EARTH FORM', designer: 'ODE COLLECTION', category: 'CASUAL', accent: '#a5a28e',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=88',
    products: [
      product('p41', 'Relaxed Linen Co-ord', 'TWO PIECE', 420, 'European linen · Sand', 'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=500&q=85'),
      product('p42', 'Everyday Tote', 'BAG', 180, 'Woven raffia', 'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=500&q=85'),
      product('p43', 'Flat Form Sandal', 'SHOES', 155, 'Vegetable-tanned leather', 'https://images.unsplash.com/photo-1562273138-f46be4ebdf33?auto=format&fit=crop&w=500&q=85'),
    ],
  },
  {
    id: 5, name: 'GOLDEN HOUR', designer: 'NNEKA HOUSE', category: 'GOWNS', accent: '#b99c72',
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1000&q=88',
    products: [
      product('p51', 'Liquid Gold Dress', 'DRESS', 890, 'Metallic silk · Gold', 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=500&q=85'),
      product('p52', 'Sun Disc Necklace', 'JEWELLERY', 190, 'Brushed gold-tone', 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=500&q=85'),
      product('p53', 'Evening Pouch', 'BAG', 240, 'Soft metallic leather', 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=500&q=85'),
    ],
  },
  {
    id: 6, name: 'CITY NOMAD', designer: 'STUDIO ADÉ', category: 'CASUAL', accent: '#9b9a91',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=88',
    products: [
      product('p61', 'Utility Overshirt', 'OUTERWEAR', 360, 'Cotton twill · Olive', 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=500&q=85'),
      product('p62', 'Curve Denim', 'TROUSERS', 220, 'Organic cotton denim', 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=500&q=85'),
      product('p63', 'Crossbody No. 02', 'BAG', 280, 'Grained leather', 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=500&q=85'),
    ],
  },
  {
    id: 7, name: 'THE GUEST', designer: 'AMARA OKAFOR', category: 'OWAMBE', accent: '#a98d91',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=88',
    products: [
      product('p71', 'Embellished Party Gown', 'DRESS', 960, 'Hand-finished · Rose', 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=500&q=85'),
      product('p72', 'Beaded Mini Bag', 'BAG', 310, 'Glass beadwork', 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=500&q=85'),
      product('p73', 'Drop Crystal Earrings', 'JEWELLERY', 135, 'Crystal · Gold-tone', 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=500&q=85'),
    ],
  },
  {
    id: 8, name: 'FORM / FUNCTION', designer: 'TUNDE STUDIO', category: 'SUITS', accent: '#8e9692',
    image: 'https://images.unsplash.com/photo-1506629905607-d9c297d8a3c5?auto=format&fit=crop&w=1000&q=88',
    products: [
      product('p81', 'Architect Blazer', 'JACKET', 510, 'Wool suiting · Charcoal', 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=500&q=85'),
      product('p82', 'Wide Leg Trouser', 'TROUSERS', 290, 'Wool suiting · Charcoal', 'https://images.unsplash.com/photo-1506629905607-d9c297d8a3c5?auto=format&fit=crop&w=500&q=85'),
      product('p83', 'Minimal Loafer', 'SHOES', 275, 'Polished leather', 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=500&q=85'),
    ],
  },
]

export const filters = ['EVERYONE', 'WOMEN', 'MEN', 'ALL', 'OWAMBE', 'GOWNS', 'SUITS', 'DINNER', 'CASUAL']
