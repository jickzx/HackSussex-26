"use client";

import { useEffect, useState } from "react";
import { rewards } from "@/lib/data";
import { getPoints, redeemReward, getRedeemedRewards } from "@/lib/store";

export default function ShopPage() {
  const [points, setPoints] = useState(0);
  const [redeemed, setRedeemed] = useState<string[]>([]);
  const [justRedeemed, setJustRedeemed] = useState<string | null>(null);

  useEffect(() => {
    setPoints(getPoints());
    setRedeemed(getRedeemedRewards());
  }, []);

  const handleRedeem = (rewardId: string, cost: number) => {
    const success = redeemReward(rewardId, cost);
    if (success) {
      setPoints(getPoints());
      setRedeemed(getRedeemedRewards());
      setJustRedeemed(rewardId);
      setTimeout(() => setJustRedeemed(null), 2000);
    }
  };

  return (
    <div className="flex flex-col gap-4 px-4 pt-4">
      {/* Header */}
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gatwick-dark">Rewards Shop</h1>
        <div className="bg-gatwick-blue text-white px-3 py-1.5 rounded-full text-sm font-bold">
          {points} pts
        </div>
      </header>

      {/* Info */}
      <p className="text-gray-500 text-sm">
        Spend your hard-earned points on exclusive rewards!
      </p>

      {/* Rewards List */}
      <div className="flex flex-col gap-3 pb-4">
        {rewards.map((reward) => {
          const isRedeemed = redeemed.includes(reward.id);
          const canAfford = points >= reward.pointsCost;
          const wasJustRedeemed = justRedeemed === reward.id;

          return (
            <div
              key={reward.id}
              className={`bg-card-bg rounded-2xl p-4 shadow-sm border transition-all ${
                isRedeemed
                  ? "border-green-200 bg-green-50"
                  : "border-gray-100"
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-gatwick-light flex items-center justify-center text-2xl shrink-0">
                  {reward.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-bold text-gatwick-dark text-sm">
                        {reward.name}
                      </p>
                      <p className="text-gray-500 text-xs mt-0.5">
                        {reward.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-gatwick-blue font-bold text-sm">
                      {reward.pointsCost} pts
                    </span>
                    {isRedeemed ? (
                      <span className="text-green-600 font-bold text-xs bg-green-100 px-3 py-1.5 rounded-full">
                        {wasJustRedeemed ? "🎉 Redeemed!" : "✅ Redeemed"}
                      </span>
                    ) : (
                      <button
                        onClick={() =>
                          handleRedeem(reward.id, reward.pointsCost)
                        }
                        disabled={!canAfford}
                        className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors ${
                          canAfford
                            ? "bg-gatwick-red text-white active:bg-red-700"
                            : "bg-gray-200 text-gray-400 cursor-not-allowed"
                        }`}
                      >
                        Redeem
                      </button>
                    )}
                  </div>
                </div>
              </div>
              {/* Category tag */}
              <div className="mt-2">
                <span className="text-[10px] bg-gatwick-light text-gatwick-blue px-2 py-0.5 rounded-full font-medium">
                  {reward.category}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
