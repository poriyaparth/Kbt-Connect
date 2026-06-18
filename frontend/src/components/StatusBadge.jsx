/**
 * StatusBadge.jsx — Color-Coded Status Badge Component
 *
 * Displays application status with appropriate colors:
 * - Applied:       Blue
 * - Under Review:  Yellow/Amber
 * - Selected:      Green
 * - Rejected:      Red
 */

const StatusBadge = ({ status }) => {
  /**
   * getStatusClass — Returns the CSS class based on status
   */
  const getStatusClass = () => {
    switch (status) {
      case 'Applied':
        return 'badge-applied';
      case 'Under Review':
        return 'badge-review';
      case 'Selected':
        return 'badge-selected';
      case 'Rejected':
        return 'badge-rejected';
      default:
        return 'badge-applied';
    }
  };

  return (
    <span className={`badge ${getStatusClass()}`}>
      {status}
    </span>
  );
};

export default StatusBadge;
