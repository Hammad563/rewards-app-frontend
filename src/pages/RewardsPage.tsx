import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { loadRewards, redeemReward } from "../redux/actions/rewardsActions";
import Alert from "../components/Alert";
import PointsBalanceCard from "../components/PointsBalanceCard";
import Skeleton from "../components/Skeleton";

export default function RewardsPage() {
  const dispatch = useAppDispatch();
  const { items: rewards, loading, error, redeemingRewardId, redeemError } =
    useAppSelector((s) => s.rewards);
  const pointsBalance = useAppSelector(
    (s) => s.auth.user?.points_balance || 0
  );

  useEffect(() => {
    dispatch(loadRewards());
  }, [dispatch]);

  if (loading) {
    return (
       <Skeleton
          boxes={[
            { h: "h-8", w: "w-48" },
            { h: "h-24" },
            { h: "h-24" },
            { h: "h-24" },
          ]}
        />
    )
  }

  if (error) {
    return (
      <div className="p-8">
        <Alert type="error" message={error} />
      </div>
    );
  }

  return (

    <div className="p-8 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-4">Redeem Rewards</h1>
      <div className="mb-6 inline-block">
        <PointsBalanceCard
          pointsBalance={pointsBalance}
          label="Your points"
        />
      </div>
        {redeemError && (
        <div className="mb-4">
          <Alert type="error" message={redeemError} />
        </div>
      )}

      {rewards.length === 0 ? (
        <div className="text-gray-600">No rewards available right now.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {rewards.map((reward) => {
            const disabled =
              reward.stock <= 0 || pointsBalance < reward.points_cost;

            const redeeming = redeemingRewardId === reward.id;

            return (
              <div
                key={reward.id}
                className="bg-white border rounded-xl shadow-sm p-4 flex flex-col"
              >
                <div className="flex-1">
                  <h2 className="text-lg font-semibold text-gray-900">
                    {reward.name}
                  </h2>
                  {reward.description && (
                    <p className="text-sm text-gray-600 mt-1">
                      {reward.description}
                    </p>
                  )}
                  <div className="mt-3 text-sm text-gray-700">
                    Cost:{" "}
                    <span className="font-semibold">
                      {reward.points_cost}
                    </span>{" "}
                    pts
                  </div>
                  <div className="mt-1 text-sm text-gray-700">
                    Stock:{" "}
                    <span className="font-semibold">{reward.stock}</span>
                  </div>
                </div>

                <button
                  disabled={disabled || redeeming}
                  onClick={() => dispatch(redeemReward(reward.id))}
                  className={`mt-4 w-full py-2 rounded-lg text-sm font-medium transition
                    ${
                      disabled
                        ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                        : "bg-gray-900 text-white hover:bg-gray-800"
                    }
                  `}
                >
                  {redeeming ? "Redeeming..." : "Redeem"}
                </button>

                {pointsBalance < reward.points_cost && (
                  <p className="text-xs text-red-600 mt-2">
                    Not enough points
                  </p>
                )}
                {reward.stock <= 0 && (
                  <p className="text-xs text-red-600 mt-2">Out of stock</p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
