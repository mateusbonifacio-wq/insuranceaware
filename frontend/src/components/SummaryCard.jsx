function SummaryCard({ summary }) {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Summary</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-blue-50 rounded-lg p-4">
          <div className="text-sm text-gray-600">Total Policies</div>
          <div className="text-2xl font-bold text-blue-600">{summary.totalPolicies}</div>
        </div>
        <div className="bg-green-50 rounded-lg p-4">
          <div className="text-sm text-gray-600">Active</div>
          <div className="text-2xl font-bold text-green-600">{summary.activeCount}</div>
        </div>
        <div className="bg-yellow-50 rounded-lg p-4">
          <div className="text-sm text-gray-600">Near Expiration</div>
          <div className="text-2xl font-bold text-yellow-600">
            {summary.nearExpirationCount}
          </div>
        </div>
        <div className="bg-red-50 rounded-lg p-4">
          <div className="text-sm text-gray-600">Expired</div>
          <div className="text-2xl font-bold text-red-600">{summary.expiredCount}</div>
        </div>
      </div>
      <div className="mt-4 pt-4 border-t">
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Total Monthly Payments:</span>
          <span className="text-lg font-semibold text-gray-900">
            {formatCurrency(summary.totalMonthly)}
          </span>
        </div>
        <div className="flex justify-between items-center mt-2">
          <span className="text-gray-600">Total Annual Payments:</span>
          <span className="text-lg font-semibold text-gray-900">
            {formatCurrency(summary.totalAnnual)}
          </span>
        </div>
        <div className="flex justify-between items-center mt-2">
          <span className="text-gray-600">Estimated Total Paid:</span>
          <span className="text-lg font-semibold text-blue-600">
            {formatCurrency(summary.totalPaid)}
          </span>
        </div>
      </div>
    </div>
  );
}

export default SummaryCard;

