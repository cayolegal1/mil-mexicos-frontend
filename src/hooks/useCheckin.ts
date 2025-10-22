import { useState, useCallback } from "react";
import { apiService } from "@/services/api";

interface GeolocationCoords {
  latitude: number;
  longitude: number;
}

interface CheckinData {
  challengeId: number;
  latitude?: number;
  longitude?: number;
  transportMode?: string;
  notes?: string;
  image?: string;
  isAutoApproved?: boolean;
  approvalConfidence?: number;
}

export function useCheckin() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Get user's current geolocation
  const getCurrentLocation = useCallback(
    (): Promise<GeolocationCoords> => {
      return new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
          reject(new Error("Tu navegador no soporta geolocalización"));
          return;
        }

        // Request permission first
        navigator.geolocation.getCurrentPosition(
          (position) => {
            resolve({
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
            });
          },
          (error) => {
            // Handle different error types
            let errorMessage = "No se pudo obtener tu ubicación";
            
            switch (error.code) {
              case error.PERMISSION_DENIED:
                errorMessage = "Necesitas dar permiso de ubicación en tu navegador para check-ins geolocalizados";
                break;
              case error.POSITION_UNAVAILABLE:
                errorMessage = "Tu ubicación no está disponible en este momento";
                break;
              case error.TIMEOUT:
                errorMessage = "La solicitud de ubicación tardó demasiado. Intenta de nuevo";
                break;
            }
            
            reject(new Error(errorMessage));
          },
          {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0,
          }
        );
      });
    },
    []
  );

  // Upload photo and get auto-approval result
  const uploadPhoto = useCallback(async (file: File) => {
    try {
      setLoading(true);
      setError(null);
      setUploadProgress(0);

      // Simulate progress (since fetch doesn't support progress natively)
      const progressInterval = setInterval(() => {
        setUploadProgress((prev) => Math.min(prev + 10, 90));
      }, 200);

      const result = await apiService.uploadCheckinPhoto(file);

      clearInterval(progressInterval);
      setUploadProgress(100);

      return result;
    } catch (err: any) {
      setError(err.message || "Failed to upload photo");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Create checkin with all data
  const createCheckin = useCallback(async (data: CheckinData) => {
    try {
      setLoading(true);
      setError(null);

      const checkin = await apiService.createCheckinWithImage(data);

      return checkin;
    } catch (err: any) {
      setError(err.message || "Failed to create check-in");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Complete check-in flow: get location, upload photo, create checkin
  const completeCheckin = useCallback(
    async (
      challengeId: number,
      photo: File | null,
      transportMode?: string,
      notes?: string
    ) => {
      try {
        setLoading(true);
        setError(null);

        // Step 1: Get current location
        let coords: GeolocationCoords | null = null;
        try {
          coords = await getCurrentLocation();
        } catch (locError: any) {
          // Location is optional, continue without it
          console.warn("Could not get location:", locError.message);
        }

        // Step 2: Upload photo if provided
        let photoData: {
          url: string;
          isAutoApproved: boolean;
          confidence: number;
        } | null = null;

        if (photo) {
          photoData = await uploadPhoto(photo);
        }

        // Step 3: Create checkin
        const checkinData: CheckinData = {
          challengeId,
          latitude: coords?.latitude,
          longitude: coords?.longitude,
          transportMode,
          notes,
          image: photoData?.url,
          isAutoApproved: photoData?.isAutoApproved,
          approvalConfidence: photoData?.confidence,
        };

        const checkin = await createCheckin(checkinData);

        return {
          checkin,
          wasAutoApproved: photoData?.isAutoApproved ?? false,
          confidence: photoData?.confidence ?? 0,
        };
      } catch (err: any) {
        setError(err.message || "Failed to complete check-in");
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [getCurrentLocation, uploadPhoto, createCheckin]
  );

  return {
    loading,
    error,
    uploadProgress,
    getCurrentLocation,
    uploadPhoto,
    createCheckin,
    completeCheckin,
  };
}
