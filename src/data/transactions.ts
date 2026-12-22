export interface Transaction {
  id: number;
  name: string;
  amount: string;
  credit?: boolean;
}

const transactions: Transaction[] = [
  { id: 1, name: "Joel Kenley", amount: "-$68.00" },
  { id: 2, name: "Mark Smith", amount: "+$320.00", credit: true },
  { id: 3, name: "Lena Roy", amount: "-$24.75" },
  { id: 4, name: "Sarah Lee", amount: "+$250.00", credit: true },
  { id: 5, name: "Daniel Obi", amount: "-$42.50" },
  { id: 6, name: "Priya Shah", amount: "+$1,200.00", credit: true },
  { id: 7, name: "Tom Becker", amount: "-$19.99" },
];

export default transactions;
