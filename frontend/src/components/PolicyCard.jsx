import { Link } from 'react-router-dom';

function PolicyCard({ policy, onDelete }) {
  const getStatusBadge = (status) => {
    const badges = {
      active: 'bg-green-100 text-green-800',
      'near-expiration': 'bg-yellow-100 text-yellow-800',
      expired: 'bg-red-100 text-red-800',
    };

    const labels = {
      active: 'Active',
      'near-expiration': 'Near Expiration',
      expired: 'Expired',
    };

    return (
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
          badges[status] || badges.active
        }`}
      >
        {labels[status] || 'Active'}
      </span>
    );
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 capitalize">
            {policy.insuranceType}
          </h3>
          <p className="text-sm text-gray-600">{policy.insurerName}</p>
        </div>
        {getStatusBadge(policy.status)}
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Start Date:</span>
          <span className="text-gray-900">{formatDate(policy.startDate)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Expiration:</span>
          <span className="text-gray-900">{formatDate(policy.expirationDate)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Payment:</span>
          <span className="text-gray-900 font-medium">
            {formatCurrency(policy.paymentAmount)}/{policy.paymentFrequency}
          </span>
        </div>
        {policy.policyNumber && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Policy #:</span>
            <span className="text-gray-900 font-mono text-xs">
              {policy.policyNumber}
            </span>
          </div>
        )}
        {policy.daysUntilExpiration !== undefined && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Days Remaining:</span>
            <span
              className={`font-medium ${
                policy.daysUntilExpiration < 0
                  ? 'text-red-600'
                  : policy.daysUntilExpiration <= 30
                  ? 'text-yellow-600'
                  : 'text-green-600'
              }`}
            >
              {policy.daysUntilExpiration < 0
                ? 'Expired'
                : `${policy.daysUntilExpiration} days`}
            </span>
          </div>
        )}
      </div>

      <div className="flex space-x-2 pt-4 border-t">
        <Link
          to={`/policy/edit/${policy.id}`}
          className="flex-1 text-center bg-blue-50 text-blue-600 px-3 py-2 rounded-md text-sm font-medium hover:bg-blue-100"
        >
          Edit
        </Link>
        <button
          onClick={() => onDelete(policy.id)}
          className="flex-1 bg-red-50 text-red-600 px-3 py-2 rounded-md text-sm font-medium hover:bg-red-100"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default PolicyCard;

