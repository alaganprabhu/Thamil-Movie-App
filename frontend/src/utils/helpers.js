import { TMDB_IMAGE_BASE, FALLBACK_POSTER, FALLBACK_BACKDROP } from './constants';

/**
 * Constructs full TMDB Image URL or returns fallback image
 */
export const getImageUrl = (path, size = 'w500', isBackdrop = false) => {
  if (!path) return isBackdrop ? FALLBACK_BACKDROP : FALLBACK_POSTER;
  return `${TMDB_IMAGE_BASE}${size}${path}`;
};

/**
 * Formats rating number to 1 decimal place (e.g. 8.4)
 */
export const formatRating = (voteAverage) => {
  if (!voteAverage && voteAverage !== 0) return 'N/A';
  return Number(voteAverage).toFixed(1);
};

/**
 * Formats date string to readable format (e.g. "2024-05-15" -> "May 15, 2024")
 */
export const formatDate = (dateString) => {
  if (!dateString) return 'Release Date Unknown';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

/**
 * Extracts year from date string (e.g. "2024-05-15" -> "2024")
 */
export const getYear = (dateString) => {
  if (!dateString) return 'N/A';
  return dateString.split('-')[0] || 'N/A';
};

/**
 * Formats runtime minutes into readable string (e.g. 148 -> "2h 28m")
 */
export const formatRuntime = (minutes) => {
  if (!minutes || minutes <= 0) return 'N/A';
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return hrs > 0 ? `${hrs}h ${mins}m` : `${mins}m`;
};

/**
 * Formats currency (e.g. 150000000 -> "$150,000,000")
 */
export const formatCurrency = (amount) => {
  if (!amount || amount <= 0) return 'N/A';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(amount);
};

/**
 * Truncates text with ellipsis
 */
export const truncateText = (text, maxLength = 120) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '...';
};
