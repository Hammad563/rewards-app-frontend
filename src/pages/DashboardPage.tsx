import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { fetchRedemptions } from "../redux/actions/redemptionsActions";
import Alert from "../components/Alert";
import PointsBalanceCard from "../components/PointsBalanceCard";
import Skeleton from "../components/Skeleton";

export default function DashboardPage() {
  const dispatch = useAppDispatch();

  const { user } = useAppSelector((s) => s.auth);
  const { items: redemptions, loading, error } = useAppSelector(
    (s) => s.redemptions
  );

  useEffect(() => {
    dispatch(fetchRedemptions());
  }, [dispatch]);

  if (loading) {
    return (
      <Skeleton
        boxes={[
          { h: "h-8", w: "w-48" },
          { h: "h-28" },
          { h: "h-6", w: "w-40" },
          { h: "h-40" },
      ]}
    />
    );
  }

  if (error) {
    return (
      <div className="p-8">
        <Alert type="error" message={error} />
      </div>
    );
  }

  const pointsBalance = user?.points_balance ?? 0;
  // probably want to do this in the backend in a real app
  // but this was not a requirement
  const pointsSpent = redemptions.reduce(
    (sum, r) => sum + (r.points_cost || 0),
    0
  );

  return (
    <div className="p-6 md:p-8 bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto space-y-6">
        <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              Welcome{user?.name ? `, ${user.name}` : ""}
            </h1>
            <p className="text-gray-600 mt-1">
              Here is your rewards overview.
            </p>
          </div>

          <PointsBalanceCard pointsBalance={pointsBalance} />
        </header>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatCard label="Total redemptions" value={redemptions.length} />
          <StatCard label="Points spent" value={pointsSpent} />
          <StatCard
            label="Last redemption"
            value={
              redemptions[0]
                ? new Date(redemptions[0].created_at).toLocaleDateString()
                : "None yet"
            }
          />
        </section>

        <div className="mt-6">
          <Link
            to="/rewards"
            className="inline-block px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
          >
            Redeem Rewards
          </Link>
        </div>

        <section className="bg-white rounded-xl shadow-sm border p-5">
          <h2 className="text-lg font-semibold text-gray-900">
            Recent Redemptions History
          </h2>

          {redemptions.length === 0 ? (
            <div className="mt-6 text-center py-10 border-2 border-dashed rounded-lg">
              <p className="text-gray-700 font-medium">No redemptions yet</p>
              <p className="text-gray-500 text-sm mt-1">
                When you redeem a reward, it will show up here.
              </p>
            </div>
          ) : (
            <ul className="mt-4 divide-y">
              {redemptions.map((r) => (
                <li
                  key={r.id}
                  className="py-4 flex items-start justify-between gap-3"
                >
                  <div>
                    <div className="font-medium text-gray-900">
                      {r.reward?.name || "Reward"}
                    </div>

                    {r.reward?.description && (
                      <div className="text-sm text-gray-600 mt-0.5">
                        {r.reward.description}
                      </div>
                    )}

                    <div className="text-xs text-gray-500 mt-1">
                      {new Date(r.created_at).toLocaleString()}
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-sm font-semibold text-gray-900">
                      {r.points_cost} pts
                    </div>
                    <StatusPill status={r.status} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border p-4">
      <div className="text-sm text-gray-500">{label}</div>
      <div className="text-2xl font-semibold text-gray-900 mt-1">{value}</div>
    </div>
  );
}

function StatusPill({ status }: { status: string }) {
  const normalized = (status || "").toLowerCase();

  const styles =
    normalized === "completed"
      ? "bg-green-50 text-green-700 border-green-200"
      : normalized === "failed"
      ? "bg-red-50 text-red-700 border-red-200"
      : "bg-gray-50 text-gray-700 border-gray-200";

  return (
    <span
      className={`inline-block mt-2 text-xs px-2 py-1 rounded-full border ${styles}`}
    >
      {status}
    </span>
  );
}
