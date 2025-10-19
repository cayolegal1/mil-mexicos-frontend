import React from "react";
import styles from "../challenge-management.module.scss";
import { editBig, eyeIcon, trashIcon } from "@/constants/SVG";
import classNames from "classnames";
import { useAdminChallenges } from "../../../../hooks/useAdmin";
import { Challenge } from "../../../../types";

const Table = () => {
  const { challenges, loading, error, deleteChallenge } = useAdminChallenges();

  if (loading) {
    return (
      <div className={styles["table__wrapper"]}>
        <div>Loading challenges...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles["table__wrapper"]}>
        <div>Error: {error}</div>
      </div>
    );
  }

  return (
    <div className={styles["table__wrapper"]}>
      <table className={styles["table"]}>
        <thead>
          <tr>
            <th>Challenge</th>
            <th>Category</th>
            <th>Locations</th>
            <th>Participants</th>
            <th>Completion</th>
            <th>Status</th>
            <th>Access</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {challenges.map((challenge) => {
            return <TableRow challenge={challenge} key={challenge.id} onDelete={deleteChallenge} />;
          })}
        </tbody>
      </table>
    </div>
  );
};
interface TableRowProps {
  challenge: Challenge;
  onDelete: (id: number) => Promise<void>;
}

const TableRow: React.FC<TableRowProps> = ({ challenge, onDelete }) => {
  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this challenge?')) {
      try {
        await onDelete(challenge.id);
      } catch (error) {
        console.error('Failed to delete challenge:', error);
      }
    }
  };

  const completionPercentage = challenge.participantsCount > 0 
    ? Math.round((challenge.completionCount / challenge.participantsCount) * 100)
    : 0;

  return (
    <tr>
      <td>
        <div className={styles["tableChallenge"]}>
          <div className={styles["tableChallenge__title"]}>
            <h6>{challenge.title}</h6>
            <p>{challenge.description}</p>
          </div>
          <div className={styles["tableChallenge__row"]}>
            <div
              className={classNames(
                styles["table__difficulty"],
                styles[challenge.difficulty]
              )}
            >
              {challenge.difficulty}
            </div>
            <p>Created: {new Date(challenge.createdAt).toLocaleDateString()}</p>
          </div>
        </div>
      </td>
      <td>{challenge.category}</td>
      <td>{challenge.locationId ? '1 location' : 'No location'}</td>
      <td>{challenge.participantsCount}</td>
      <td>
        <div className={styles["progress"]}>
          <div className={styles["progress__bar"]}>
            <span style={{ width: `${completionPercentage}%` }}></span>
          </div>
          <p>{completionPercentage}%</p>
        </div>
      </td>
      <td>
        <div
          className={classNames(
            styles["table__status"],
            styles[challenge.isActive ? 'active' : 'inactive']
          )}
        >
          {challenge.isActive ? 'Active' : 'Inactive'}
        </div>
      </td>
      <td>
        <div
          className={classNames(
            styles["table__access"],
            styles[challenge.access]
          )}
        >
          {challenge.access}
        </div>
      </td>
      <td>
        <div className={styles["table__actions"]}>
          <button type="button" title="View">{eyeIcon}</button>
          <button type="button" title="Edit">{editBig}</button>
          <button type="button" title="Delete" onClick={handleDelete}>{trashIcon}</button>
        </div>
      </td>
    </tr>
  );
};
export default Table;
