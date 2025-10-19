import React, { useState } from 'react';
import { useAdminPhotos } from '../../hooks/useAdminPanel';
import { AdminPhoto } from '../../types';
import styles from './photo-moderation.module.scss';

export const PhotoModeration: React.FC = () => {
  const { photos, loading, error, pagination, approvePhoto, rejectPhoto } = useAdminPhotos();
  const [rejectReason, setRejectReason] = useState('');
  const [showRejectModal, setShowRejectModal] = useState<number | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleApprove = async (checkinId: number) => {
    try {
      setIsProcessing(true);
      await approvePhoto(checkinId);
    } catch (error) {
      console.error('Failed to approve photo:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReject = async (checkinId: number) => {
    if (!rejectReason.trim()) {
      alert('Please provide a reason for rejection');
      return;
    }

    try {
      setIsProcessing(true);
      await rejectPhoto(checkinId, rejectReason);
      setShowRejectModal(null);
      setRejectReason('');
    } catch (error) {
      console.error('Failed to reject photo:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className={styles.loading}>
        <div>Loading photos for moderation...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.error}>
        <div>Error: {error}</div>
      </div>
    );
  }

  if (photos.length === 0) {
    return (
      <div className={styles.empty}>
        <div>No photos pending moderation</div>
      </div>
    );
  }

  return (
    <div className={styles.photoModeration}>
      <div className={styles.header}>
        <h2>Photo Moderation</h2>
        <p>{pagination.total} photos pending review</p>
      </div>

      <div className={styles.photosGrid}>
        {photos.map((photo) => (
          <div key={photo.id} className={styles.photoCard}>
            <div className={styles.photoHeader}>
              <div className={styles.userInfo}>
                <img 
                  src={photo.user.avatar || '/default-avatar.png'} 
                  alt={photo.user.name}
                  className={styles.avatar}
                />
                <div>
                  <div className={styles.userName}>{photo.user.name}</div>
                  <div className={styles.userEmail}>{photo.user.email}</div>
                </div>
              </div>
              <div className={styles.challengeInfo}>
                <div className={styles.challengeTitle}>{photo.challenge.title}</div>
                <div className={styles.challengeCategory}>{photo.challenge.category}</div>
              </div>
            </div>

            {photo.image && (
              <div className={styles.photoContainer}>
                <img 
                  src={photo.image} 
                  alt="Check-in photo"
                  className={styles.photo}
                />
              </div>
            )}

            <div className={styles.photoDetails}>
              {photo.notes && (
                <div className={styles.notes}>
                  <strong>Notes:</strong> {photo.notes}
                </div>
              )}
              
              {photo.transportMode && (
                <div className={styles.transport}>
                  <strong>Transport:</strong> {photo.transportMode}
                </div>
              )}

              {photo.location && (
                <div className={styles.location}>
                  <strong>Location:</strong> {photo.location.name}
                  {photo.location.city && `, ${photo.location.city}`}
                  {photo.location.state && `, ${photo.location.state}`}
                </div>
              )}

              <div className={styles.timestamp}>
                <strong>Submitted:</strong> {new Date(photo.createdAt).toLocaleString()}
              </div>
            </div>

            <div className={styles.actions}>
              <button
                className={styles.approveButton}
                onClick={() => handleApprove(photo.id)}
                disabled={isProcessing}
              >
                ✓ Approve
              </button>
              <button
                className={styles.rejectButton}
                onClick={() => setShowRejectModal(photo.id)}
                disabled={isProcessing}
              >
                ✗ Reject
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Reject Modal */}
      {showRejectModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <h3>Reject Photo</h3>
            <p>Please provide a reason for rejecting this photo:</p>
            <textarea
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="Enter rejection reason..."
              className={styles.reasonInput}
              rows={4}
            />
            <div className={styles.modalActions}>
              <button
                className={styles.cancelButton}
                onClick={() => {
                  setShowRejectModal(null);
                  setRejectReason('');
                }}
              >
                Cancel
              </button>
              <button
                className={styles.confirmRejectButton}
                onClick={() => handleReject(showRejectModal)}
                disabled={isProcessing || !rejectReason.trim()}
              >
                {isProcessing ? 'Processing...' : 'Reject Photo'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div className={styles.pagination}>
          <button
            disabled={pagination.page === 1}
            onClick={() => window.location.reload()} // Simple refresh for now
          >
            Previous
          </button>
          <span>
            Page {pagination.page} of {pagination.totalPages}
          </span>
          <button
            disabled={pagination.page === pagination.totalPages}
            onClick={() => window.location.reload()} // Simple refresh for now
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default PhotoModeration;




