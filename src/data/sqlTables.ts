import { SqlTable } from '../types';

export const SQL_TABLES: SqlTable[] = [
  {
    name: 'students',
    sinhalaLabel: 'සිසුන්ගේ දත්ත වගුව (students)',
    columns: ['id', 'name', 'city', 'course', 'marks', 'age'],
    rows: [
      { id: 1, name: 'කසුන් පෙරේරා', city: 'Colombo', course: 'Python', marks: 86, age: 19 },
      { id: 2, name: 'නිමේෂා සිල්වා', city: 'Kandy', course: 'JavaScript', marks: 92, age: 21 },
      { id: 3, name: 'දිනුක ජයවර්ධන', city: 'Galle', course: 'Python', marks: 74, age: 18 },
      { id: 4, name: 'සඳුනි ප්‍රනාන්දු', city: 'Colombo', course: 'HTML & CSS', marks: 88, age: 20 },
      { id: 5, name: 'තාරක බණ්ඩාර', city: 'Kandy', course: 'SQL', marks: 65, age: 22 },
      { id: 6, name: 'හිරුණි රත්නායක', city: 'Matara', course: 'Python', marks: 95, age: 19 },
      { id: 7, name: 'අවිශ්ක ගුණසේකර', city: 'Galle', course: 'C++', marks: 79, age: 23 },
      { id: 8, name: 'මල්ෂා වික්‍රමසිංහ', city: 'Colombo', course: 'SQL', marks: 90, age: 21 },
    ],
  },
  {
    name: 'products',
    sinhalaLabel: 'භාණ්ඩ වගුව (products)',
    columns: ['id', 'title', 'category', 'price_lkr', 'stock'],
    rows: [
      { id: 1, title: 'Mechanical Keyboard', category: 'Hardware', price_lkr: 14500, stock: 12 },
      { id: 2, title: 'USB-C Hub', category: 'Accessories', price_lkr: 6200, stock: 28 },
      { id: 3, title: 'Laptop Stand', category: 'Accessories', price_lkr: 4800, stock: 19 },
      { id: 4, title: '24 inch Monitor', category: 'Hardware', price_lkr: 48500, stock: 6 },
      { id: 5, title: 'Wireless Mouse', category: 'Hardware', price_lkr: 5400, stock: 34 },
      { id: 6, title: 'Notebook Set', category: 'Stationery', price_lkr: 1250, stock: 50 },
    ],
  },
];
