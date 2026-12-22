"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import transactions from "@/data/transactions";

// Position of each stacked card. Slot -1 is the hidden spot a new
// transaction enters from; the last slot is where the oldest one fades out.
const SLOTS: Record<number, string> = {
  [-1]: "-translate-y-6 scale-105 opacity-0 z-40",
  0: "translate-y-0 scale-100 opacity-100 z-30",
  1: "translate-y-[34px] scale-[0.92] opacity-50 z-20",
  2: "translate-y-[68px] scale-[0.84] opacity-20 z-10",
  3: "translate-y-[90px] scale-[0.76] opacity-0 z-0",
};

const INTERVAL_MS = 2800;

const TransactionFeed = () => {
  // `offset` is the index of the transaction currently at the front.
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setOffset((o) => o + 1), INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);

  // The newest transaction has the highest index. Render one card per slot,
  // keyed by its position in the endless sequence so React keeps each card
  // mounted while it moves and the CSS transition animates it.
  const cards = [-1, 0, 1, 2, 3].map((slot) => {
    const sequence = offset - slot;
    // Map so the stack starts as transactions[0], [1], [2] from front to back.
    const index =
      ((-sequence % transactions.length) + transactions.length) %
      transactions.length;
    return { slot, sequence, transaction: transactions[index] };
  });

  return (
    <div className="relative h-[124px]">
      {cards.map(({ slot, sequence, transaction }) => (
        <div
          key={sequence}
          aria-hidden={slot !== 0}
          className={`absolute inset-x-0 top-0 origin-top flex items-center justify-between gap-4 bg-grey-11 border border-grey-15 rounded-lg px-4 py-3 transition-all duration-700 ease-out ${SLOTS[slot]}`}
        >
          <div className="flex items-center gap-3">
            <Image src="/assets/icons/transfer.svg" alt="" width={30} height={30} />
            <div>
              <p className="text-grey-70 text-[10px] font-light">Transaction</p>
              <p className="text-white text-sm">{transaction.name}</p>
            </div>
          </div>
          <p
            className={`text-sm font-medium ${
              transaction.credit ? "text-green" : "text-white"
            }`}
          >
            {transaction.amount}
          </p>
        </div>
      ))}
    </div>
  );
};

export default TransactionFeed;
