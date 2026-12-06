const MEDIA = {
  hero: {
    video: '',
    slideshow: [
      'https://images.unsplash.com/photo-1760982192590-de2b005bb4d5?auto=format&fit=crop&w=1920&h=1200&q=75',
      'https://images.unsplash.com/photo-1671713682264-ecf27750b276?auto=format&fit=crop&w=1920&h=1200&q=75',
      'https://images.unsplash.com/photo-1766832255363-c9f060ade8b0?auto=format&fit=crop&w=1920&h=1200&q=75',
      'https://images.unsplash.com/photo-1648808678115-1ced7edbdab0?auto=format&fit=crop&w=1920&h=1200&q=75'
    ]
  },

  about: {
    main: 'https://images.unsplash.com/photo-1766832255363-c9f060ade8b0?auto=format&fit=crop&w=900&h=1100&q=75'
  },

  menu: {
    food: [
      { id: 'f1', name: 'Truffle Butter Naan', desc: 'Hand-stretched flatbread brushed with black truffle butter, served with whipped ricotta', price: 450, image: 'https://images.unsplash.com/photo-1640625314547-aee9a7696589?auto=format&fit=crop&w=800&h=600&q=75' },
      { id: 'f2', name: 'Tandoori Lamb Chops', desc: 'New Zealand lamb marinated in yoghurt, kashmiri chilli, smoked paprika, char-grilled', price: 1250, image: 'https://images.unsplash.com/photo-1766589152283-560b6d0d0fb6?auto=format&fit=crop&w=800&h=600&q=75' },
      { id: 'f3', name: 'Pan-Seared Scallops', desc: 'Hokkaido scallops, cauliflower purée, caper-brown butter, micro herbs', price: 1450, image: 'https://images.unsplash.com/photo-1758580815331-44e9214c3e6a?auto=format&fit=crop&w=800&h=600&q=75' },
      { id: 'f4', name: 'Wild Mushroom Risotto', desc: 'Carnaroli rice, foraged mushrooms, aged parmesan, truffle oil, chives', price: 950, image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=800&h=600&q=75' },
      { id: 'f5', name: 'Duck Breast à l\'Orange', desc: 'Magret duck, orange-ginger glaze, dauphinoise potatoes, seasonal greens', price: 1350, image: 'https://images.unsplash.com/photo-1504973960431-1c467e159aa4?auto=format&fit=crop&w=800&h=600&q=75' },
      { id: 'f6', name: 'Burrata & Heirloom Tomato', desc: 'Creamy burrata, rainbow tomatoes, basil pesto, aged balsamic, grilled sourdough', price: 850, image: 'https://images.unsplash.com/photo-1619711667542-c049700dd9e0?auto=format&fit=crop&w=800&h=600&q=75' },
      { id: 'f7', name: 'Lobster Thermidor', desc: 'Half Boston lobster, brandy-cream sauce, gruyère gratin, herb salad', price: 2200, image: 'https://images.unsplash.com/photo-1519351635902-7c60d09cb2ed?auto=format&fit=crop&w=800&h=600&q=75' },
      { id: 'f8', name: 'Wagyu Beef Slider Trio', desc: 'A5 wagyu, truffle aioli, caramelised onions, brioche buns, frites', price: 1650, image: 'https://images.unsplash.com/photo-1778855400007-37cbd89592ef?auto=format&fit=crop&w=800&h=600&q=75' },
      { id: 'f9', name: 'Roasted Cauliflower Steak', desc: 'Charred cauliflower, romesco sauce, toasted almonds, pomegranate, tahini drizzle', price: 750, image: 'https://images.unsplash.com/photo-1585658930672-bbee7a596e2a?auto=format&fit=crop&w=800&h=600&q=75' }
    ],
    beverages: [
      { id: 'b1', name: 'Single Malt Whisky Flight', desc: 'Three 30ml pours: Glenlivet 18, Yamazaki 12, Talisker 10', price: 2800, image: 'https://images.unsplash.com/photo-1760464022264-228143a04792?auto=format&fit=crop&w=800&h=600&q=75' },
      { id: 'b2', name: 'Premium Gin Selection', desc: 'Monkey 47, Hendrick\'s, Roku, Tanqueray 10 — served with fever-tree tonic', price: 1200, image: 'https://images.unsplash.com/photo-1569924995007-e591d333f882?auto=format&fit=crop&w=800&h=600&q=75' },
      { id: 'b3', name: 'Aged Rum Tasting', desc: 'Diplomático Reserva, Ron Zacapa 23, Plantation XO — 30ml each', price: 2200, image: 'https://images.unsplash.com/photo-1762702318989-6f770ae9190f?auto=format&fit=crop&w=800&h=600&q=75' },
      { id: 'b4', name: 'Craft Beer Board', desc: 'Four 150ml tasters: IPA, Stout, Saison, Lager from local microbreweries', price: 950, image: 'https://images.unsplash.com/photo-1677498439419-fede02f61e19?auto=format&fit=crop&w=800&h=600&q=75' },
      { id: 'b5', name: 'Natural Wine by Glass', desc: 'Rotating selection of orange, red, white — ask your server for today\'s pour', price: 850, image: 'https://images.unsplash.com/photo-1596463989140-3b600dab72e5?auto=format&fit=crop&w=800&h=600&q=75' },
      { id: 'b6', name: 'Champagne & Sparkling', desc: 'Moët Impérial, Veuve Clicquot, Prosecco Superiore — by glass or bottle', price: 1800, image: 'https://images.unsplash.com/photo-1546567075-d7113bee3c4a?auto=format&fit=crop&w=800&h=600&q=75' },
      { id: 'b7', name: 'Cold Brew Coffee', desc: 'Single-origin Ethiopian, steeped 18 hours, served over ice with orange peel', price: 350, image: 'https://images.unsplash.com/photo-1765690835487-8da60d318d0f?auto=format&fit=crop&w=800&h=600&q=75' },
      { id: 'b8', name: 'Artisanal Mocktails', desc: 'Seasonal fruit shrubs, house-made syrups, fresh herbs — alcohol-free indulgence', price: 450, image: 'https://images.unsplash.com/photo-1568644396922-5c3bfae12521?auto=format&fit=crop&w=800&h=600&q=75' }
    ],
    cocktails: [
      { id: 'c1', name: 'CJ Old Fashioned', desc: 'Bourbon, demerara, angostura, orange bitters, smoked oak', price: 750, image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=800&h=600&q=75' },
      { id: 'c2', name: 'Saffron Martini', desc: 'Vodka, saffron-infused vermouth, cardamom bitters, gold leaf', price: 850, image: 'https://images.unsplash.com/photo-1597075687490-8f673c6c17f6?auto=format&fit=crop&w=800&h=600&q=75' },
      { id: 'c3', name: 'Tamarind Whiskey Sour', desc: 'Rye whiskey, tamarind paste, egg white, jaggery syrup, black salt rim', price: 800, image: 'https://images.unsplash.com/photo-1582106245687-cbb466a9f07f?auto=format&fit=crop&w=800&h=600&q=75' },
      { id: 'c4', name: 'Rose & Lychee Gimlet', desc: 'Gin, rose syrup, lychee liqueur, lime, edible rose petals', price: 750, image: 'https://images.unsplash.com/photo-1556855810-ac404aa91e85?auto=format&fit=crop&w=800&h=600&q=75' },
      { id: 'c5', name: 'Smoked Negroni', desc: 'Gin, campari, sweet vermouth, smoked with cinnamon wood', price: 800, image: 'https://images.unsplash.com/photo-1781229851767-82d888cc73b2?auto=format&fit=crop&w=800&h=600&q=75' },
      { id: 'c6', name: 'Coconut Espresso Martini', desc: 'Vodka, coffee liqueur, coconut cream, cold brew, toasted coconut', price: 750, image: 'https://images.unsplash.com/photo-1517959105821-eaf2591984ca?auto=format&fit=crop&w=800&h=600&q=75' },
      { id: 'c7', name: 'Mezcal Paloma', desc: 'Mezcal, grapefruit soda, lime, agave, tajín rim', price: 850, image: 'https://images.unsplash.com/photo-1626688445658-c948f32d68ba?auto=format&fit=crop&w=800&h=600&q=75' },
      { id: 'c8', name: 'Fig & Thyme Collins', desc: 'Gin, fig jam, thyme syrup, lemon, soda water', price: 750, image: 'https://images.unsplash.com/photo-1651877546976-ab61bf889b68?auto=format&fit=crop&w=800&h=600&q=75' }
    ],
    specials: [
      { id: 's1', name: 'Chef\'s Tasting Menu', desc: 'Seven-course seasonal journey with optional wine pairing — changes weekly', price: 4500, image: 'https://images.unsplash.com/photo-1750943082452-c714763f73b2?auto=format&fit=crop&w=800&h=600&q=75' },
      { id: 's2', name: 'Sunday Roast Board', desc: 'Rotating protein, yorkshire pudding, seasonal vegetables, rich gravy — serves two', price: 2800, image: 'https://images.unsplash.com/photo-1633436375795-12b3b339712f?auto=format&fit=crop&w=800&h=600&q=75' },
      { id: 's3', name: 'Seafood Tower', desc: 'Oysters, prawns, crab, lobster, ceviche, mignonette, cocktail sauce — for 2-4', price: 5500, image: 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?auto=format&fit=crop&w=800&h=600&q=75' },
      { id: 's4', name: 'Wagyu Tomahawk (1.2kg)', desc: 'Australian MS9+, bone-in, served with bone marrow, chimichurri, truffle fries', price: 7800, image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=800&h=600&q=75' },
      { id: 's5', name: 'Vegetarian Tasting', desc: 'Five-course plant-based menu showcasing seasonal produce and house ferments', price: 3200, image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&h=600&q=75' },
      { id: 's6', name: 'Dessert Experience', desc: 'Three miniature desserts with dessert wine pairing — ask for today\'s creation', price: 1200, image: 'https://images.unsplash.com/photo-1577969181928-69c4e557c99a?auto=format&fit=crop&w=800&h=600&q=75' }
    ]
  },

  events: {
    video: 'https://assets.mixkit.co/videos/4043/4043-360.mp4',
    fallback: 'https://images.unsplash.com/photo-1541804627596-3b5b9ef58c93?auto=format&fit=crop&w=800&h=600&q=75',
    upcoming: [
      { id: 'e1', date: '2027-01-15', day: '15', month: 'JAN', title: 'Jazz Night with The Blue Notes', time: '8:00 PM', type: 'live', image: 'https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?auto=format&fit=crop&w=800&h=600&q=75' },
      { id: 'e2', date: '2027-01-19', day: '19', month: 'JAN', title: 'Friday Night Deep House — DJ Arjun', time: '10:00 PM', type: 'dj', image: 'https://images.unsplash.com/photo-1764510377343-e5b12385791b?auto=format&fit=crop&w=800&h=600&q=75' },
      { id: 'e3', date: '2027-01-21', day: '21', month: 'JAN', title: 'Acoustic Sunday — Singer Songwriter Series', time: '7:00 PM', type: 'live', image: 'https://images.unsplash.com/photo-1531971772042-d189c2021395?auto=format&fit=crop&w=800&h=600&q=75' },
      { id: 'e4', date: '2027-01-26', day: '26', month: 'JAN', title: 'Republic Day Brunch & Live Band', time: '12:00 PM', type: 'special', image: 'https://images.unsplash.com/photo-1541804627596-3b5b9ef58c93?auto=format&fit=crop&w=800&h=600&q=75' },
      { id: 'e5', date: '2027-02-02', day: '02', month: 'FEB', title: 'Whisky Pairing Dinner — 5 Courses', time: '7:30 PM', type: 'special', image: 'https://images.unsplash.com/photo-1760530627723-044765c071d4?auto=format&fit=crop&w=800&h=600&q=75' },
      { id: 'e6', date: '2027-02-10', day: '10', month: 'FEB', title: 'Valentine\'s Eve Jazz & Cocktails', time: '8:00 PM', type: 'special', image: 'https://images.unsplash.com/photo-1778694277039-5cbf0b9a1fcf?auto=format&fit=crop&w=800&h=600&q=75' },
      { id: 'e7', date: '2027-02-14', day: '14', month: 'FEB', title: 'Valentine\'s Day Tasting Menu', time: '7:00 PM', type: 'special', image: 'https://images.unsplash.com/photo-1776993298429-9e68237f433a?auto=format&fit=crop&w=800&h=600&q=75' },
      { id: 'e8', date: '2027-02-16', day: '16', month: 'FEB', title: 'Friday Nu-Disco — DJ Priya', time: '10:00 PM', type: 'dj', image: 'https://images.unsplash.com/photo-1759336773390-200b9e86b386?auto=format&fit=crop&w=800&h=600&q=75' }
    ]
  },

  privateDining: {
    spaces: [
      { id: 'p1', name: 'The Velvet Room', capacity: '12–24', features: 'Private bar, AV system, dedicated server', image: 'https://images.unsplash.com/photo-1768397003905-a202ea6325f5?auto=format&fit=crop&w=800&h=600&q=75' },
      { id: 'p2', name: 'The Garden Pavilion', capacity: '20–40', features: 'Outdoor terrace, retractable roof, garden view', image: 'https://images.unsplash.com/photo-1786295222216-04619650e14f?auto=format&fit=crop&w=800&h=600&q=75' },
      { id: 'p3', name: 'The Chef\'s Table', capacity: '8–16', features: 'Kitchen view, custom tasting menu, wine pairing', image: 'https://images.unsplash.com/photo-1778731660106-353b0856a122?auto=format&fit=crop&w=800&h=600&q=75' }
    ],
    packages: [
      { id: 'pk1', name: 'Intimate Gathering', price: 4500, perPerson: true, featured: false, features: ['3-course set menu', 'Welcome cocktail', '2-hour beverage package', 'Dedicated service staff', 'Basic AV setup'] },
      { id: 'pk2', name: 'Celebration Package', price: 6500, perPerson: true, featured: true, features: ['4-course tasting menu', 'Welcome champagne', '3-hour premium beverage package', 'Custom cake & décor', 'DJ / live music option', 'Photography package available'] },
      { id: 'pk3', name: 'Grand Soirée', price: 9500, perPerson: true, featured: false, features: ['5-course chef\'s tasting', 'Premium champagne reception', '4-hour open bar (top shelf)', 'Full venue styling', 'Live band / DJ included', 'Professional photography', 'Late-night snack station', 'Valet parking for guests'] }
    ]
  },

  offers: [
    { id: 'o1', badge: 'Weekday Special', title: 'Monday–Wednesday Lunch', desc: 'Two-course lunch with a glass of house wine or craft beer. Available 12 PM – 4 PM.', validity: 'Mon–Wed, 12–4 PM', image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&h=600&q=75' },
    { id: 'o2', badge: 'Ladies\' Night', title: 'Thursday Unwind', desc: 'Complimentary signature cocktail for ladies. 50% off on all bottled wines. DJ from 8 PM.', validity: 'Every Thursday, 7 PM onwards', image: 'https://images.unsplash.com/photo-1702725365144-6e8584ea54e4?auto=format&fit=crop&w=800&h=600&q=75' },
    { id: 'o3', badge: 'Weekend Brunch', title: 'Saturday & Sunday Brunch', desc: 'Unlimited small plates, free-flowing mimosas & bloody marys. Live acoustic set.', validity: 'Sat–Sun, 12–4 PM', image: 'https://images.unsplash.com/photo-1764236307312-6ead0505ad3a?auto=format&fit=crop&w=800&h=600&q=75' },
    { id: 'o4', badge: 'Seasonal', title: 'Winter Warmers', desc: 'Hot toddies, mulled wine, spiced hot chocolate — buy one get one on all warm cocktails.', validity: 'Dec 2026 – Feb 2027', image: 'https://images.unsplash.com/photo-1622322816396-4363b777eee7?auto=format&fit=crop&w=800&h=600&q=75' },
    { id: 'o5', badge: 'Festive', title: 'New Year\'s Eve Gala', desc: 'Seven-course tasting, premium open bar, live band, midnight champagne, party favours.', validity: 'Dec 31, 2026, 8 PM – 2 AM', image: 'https://images.unsplash.com/photo-1580657274234-7339717f4541?auto=format&fit=crop&w=800&h=600&q=75' },
    { id: 'o6', badge: 'Corporate', title: 'Corporate Lunch Packages', desc: 'Set menus from ₹1,200 pp. Private space, AV, dedicated coordinator. Min 10 guests.', validity: 'Mon–Fri, 12–3 PM', image: 'https://images.unsplash.com/photo-1786209676822-b0224e8f3b7f?auto=format&fit=crop&w=800&h=600&q=75' }
  ],

  gallery: [
    { id: 'g1', category: 'interior', title: 'Main Lounge', image: 'https://images.unsplash.com/photo-1760982192590-de2b005bb4d5?auto=format&fit=crop&w=800&h=600&q=75' },
    { id: 'g2', category: 'interior', title: 'Velvet Room', image: 'https://images.unsplash.com/photo-1768397003905-a202ea6325f5?auto=format&fit=crop&w=800&h=600&q=75' },
    { id: 'g3', category: 'interior', title: 'Bar Counter', image: 'https://images.unsplash.com/photo-1648808678115-1ced7edbdab0?auto=format&fit=crop&w=800&h=600&q=75' },
    { id: 'g4', category: 'interior', title: 'Garden Pavilion', image: 'https://images.unsplash.com/photo-1714381633320-e5c3fd0f14db?auto=format&fit=crop&w=800&h=600&q=75' },
    { id: 'g5', category: 'food', title: 'Truffle Butter Naan', image: 'https://images.unsplash.com/photo-1611107415406-1c12f8cda424?auto=format&fit=crop&w=800&h=600&q=75' },
    { id: 'g6', category: 'food', title: 'Lamb Chops', image: 'https://images.unsplash.com/photo-1761983723667-99c7fd98af53?auto=format&fit=crop&w=800&h=600&q=75' },
    { id: 'g7', category: 'food', title: 'Seafood Tower', image: 'https://images.unsplash.com/photo-1765100479761-2359e22fbe16?auto=format&fit=crop&w=800&h=600&q=75' },
    { id: 'g8', category: 'food', title: 'Dessert Platter', image: 'https://images.unsplash.com/photo-1476887334197-56adbf254e1a?auto=format&fit=crop&w=800&h=600&q=75' },
    { id: 'g9', category: 'events', title: 'Jazz Night', image: 'https://images.unsplash.com/photo-1613870861074-0ada4c7acbc1?auto=format&fit=crop&w=800&h=600&q=75' },
    { id: 'g10', category: 'events', title: 'DJ Night', image: 'https://images.unsplash.com/photo-1578736641330-3155e606cd40?auto=format&fit=crop&w=800&h=600&q=75' },
    { id: 'g11', category: 'events', title: 'Private Party', image: 'https://images.unsplash.com/photo-1758272133542-b3107b947fc2?auto=format&fit=crop&w=800&h=600&q=75' },
    { id: 'g12', category: 'events', title: 'Whisky Dinner', image: 'https://images.unsplash.com/photo-1780543034313-cbcb532fcdbf?auto=format&fit=crop&w=800&h=600&q=75' },
    { id: 'g13', category: 'ambience', title: 'Candlelit Table', image: 'https://images.unsplash.com/photo-1776993298429-9e68237f433a?auto=format&fit=crop&w=800&h=600&q=75' },
    { id: 'g14', category: 'ambience', title: 'Sunset Terrace', image: 'https://images.unsplash.com/photo-1774643460689-0eb3452bcf31?auto=format&fit=crop&w=800&h=600&q=75' },
    { id: 'g15', category: 'ambience', title: 'Chandelier Detail', image: 'https://images.unsplash.com/photo-1592318072094-2694c98adb73?auto=format&fit=crop&w=800&h=600&q=75' },
    { id: 'g16', category: 'ambience', title: 'Fire Pit', image: 'https://images.unsplash.com/photo-1527359443443-84a48aec73d2?auto=format&fit=crop&w=800&h=600&q=75' },
    { id: 'g17', category: 'guests', title: 'Couples Dinner', image: 'https://images.unsplash.com/photo-1778694277039-5cbf0b9a1fcf?auto=format&fit=crop&w=800&h=600&q=75' },
    { id: 'g18', category: 'guests', title: 'Friends Toasting', image: 'https://images.unsplash.com/photo-1601118964938-228a89955311?auto=format&fit=crop&w=800&h=600&q=75' },
    { id: 'g19', category: 'guests', title: 'Celebration', image: 'https://images.unsplash.com/photo-1671031990999-77f3bd7e9731?auto=format&fit=crop&w=800&h=600&q=75' },
    { id: 'g20', category: 'guests', title: 'Business Lunch', image: 'https://images.unsplash.com/photo-1696627958251-775068a8ddbc?auto=format&fit=crop&w=800&h=600&q=75' }
  ],

  testimonials: [
    { id: 't1', quote: 'The most memorable evening in Delhi. The saffron martini alone is worth the visit, but the jazz trio made it magical.', author: 'R. Sharma', photo: 'https://images.unsplash.com/photo-1597075687490-8f673c6c17f6?auto=format&fit=crop&w=700&h=800&q=75', label: 'Sample review' },
    { id: 't2', quote: 'We hosted our anniversary dinner in the Velvet Room. Flawless service, incredible tasting menu, and the team made us feel like royalty.', author: 'A. & V. Patel', photo: 'https://images.unsplash.com/photo-1768397003905-a202ea6325f5?auto=format&fit=crop&w=700&h=800&q=75', label: 'Sample review' },
    { id: 't3', quote: 'Best cocktails in the city. The tamarind whiskey sour is a revelation. Live music on Tuesdays is the perfect mid-week treat.', author: 'M. Singh', photo: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=700&h=800&q=75', label: 'Sample review' },
    { id: 't4', quote: 'Sunday brunch is our new family tradition. The kids love the garden pavilion, we love the free-flow mimosas. Everyone wins.', author: 'P. Family', photo: 'https://images.unsplash.com/photo-1786295222216-04619650e14f?auto=format&fit=crop&w=700&h=800&q=75', label: 'Sample review' },
    { id: 't5', quote: 'Corporate dinner for 30 — the Chef\'s Table experience exceeded every expectation. Custom menu, perfect wine pairings, seamless execution.', author: 'S. Gupta', photo: 'https://images.unsplash.com/photo-1778731660106-353b0856a122?auto=format&fit=crop&w=700&h=800&q=75', label: 'Sample review' },
    { id: 't6', quote: 'The garden pavilion at sunset is unbeatable. Great for dates or celebrations. Staff remembers your preferences — true hospitality.', author: 'N. Reddy', photo: 'https://images.unsplash.com/photo-1714381633320-e5c3fd0f14db?auto=format&fit=crop&w=700&h=800&q=75', label: 'Sample review' }
  ],

  // photos used beside forms, FAQ, contact and in the footer
  sidePhotos: {
    enquiry: 'https://images.unsplash.com/photo-1785960862202-169ad89e3469?auto=format&fit=crop&w=900&h=1100&q=75',
    reserve: 'https://images.unsplash.com/photo-1776993298429-9e68237f433a?auto=format&fit=crop&w=900&h=1100&q=75',
    faq: 'https://images.unsplash.com/photo-1759646827243-9ec6cb0a1171?auto=format&fit=crop&w=900&h=1100&q=75',
    contact: 'https://images.unsplash.com/photo-1671713682264-ecf27750b276?auto=format&fit=crop&w=1200&h=700&q=75'
  },

  faq: [
    { q: 'How far in advance should I book a table?', a: 'We recommend booking 2–3 days ahead for weekends, and 1 day for weekdays. Walk-ins are welcome subject to availability.' },
    { q: 'Is there a dress code?', a: 'Smart casual. No shorts, flip-flops, or sportswear after 7 PM. Jackets are not required but always welcome.' },
    { q: 'Is valet parking available?', a: 'Yes, complimentary valet parking is available from 12 PM until close. Self-parking is also available in the building basement.' },
    { q: 'What is the age policy?', a: 'Guests must be 21+ after 9 PM. Families with children are welcome for lunch and early dinner (before 9 PM).' },
    { q: 'What is your cancellation policy for reservations?', a: 'Free cancellation up to 4 hours before your booking. Late cancellations or no-shows incur a ₹500 per person charge.' },
    { q: 'Can I book the venue for a private event?', a: 'Absolutely. We offer three private spaces for 8–40 guests with customisable packages. Submit an enquiry form or call us to discuss.' },
    { q: 'Do you accommodate dietary restrictions?', a: 'Yes, please inform us at booking or on arrival. Our kitchen caters to vegetarian, vegan, gluten-free, nut-free, and other requirements.' },
    { q: 'Is there a corkage fee?', a: 'We do not permit outside alcohol. Our curated wine and spirits list is designed to complement the menu.' }
  ]
};

function getMedia(key) {
  const keys = key.split('.');
  let result = MEDIA;
  for (const k of keys) {
    if (result && typeof result === 'object' && k in result) {
      result = result[k];
    } else {
      return null;
    }
  }
  return result;
}

function getImageUrl(path) {
  const media = getMedia(path);
  return media || '';
}

function getFallbackGradient(category) {
  const gradients = {
    hero: 'linear-gradient(135deg, #071A17 0%, #0F2C27 50%, #071A17 100%)',
    lounge: 'linear-gradient(135deg, #0F2C27 0%, #071A17 100%)',
    cocktail: 'linear-gradient(135deg, #C9A961 0%, #A3853F 100%)',
    food: 'linear-gradient(135deg, #D9CFB4 0%, #C9A961 100%)',
    interior: 'linear-gradient(135deg, #071A17 0%, #0F2C27 100%)',
    default: 'linear-gradient(135deg, #0F2C27 0%, #071A17 100%)'
  };
  return gradients[category] || gradients.default;
}