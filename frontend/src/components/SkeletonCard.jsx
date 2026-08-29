import React from 'react';

const SkeletonCard = () => {
  return (
    <div className="bg-dark-card/60 rounded-xl overflow-hidden border border-slate-800/80 flex flex-col animate-pulse">
      {/* Poster Skeleton */}
      <div className="relative aspect-[2/3] w-full bg-slate-800/80 animate-shimmer" />

      {/* Content Skeleton */}
      <div className="p-4 flex flex-col gap-2 flex-grow">
        {/* Title */}
        <div className="h-5 bg-slate-800/90 rounded w-3/4 animate-shimmer" />
        
        {/* Subtitle / Details */}
        <div className="flex items-center justify-between mt-2">
          <div className="h-4 bg-slate-800/60 rounded w-1/4 animate-shimmer" />
          <div className="h-4 bg-slate-800/60 rounded w-1/3 animate-shimmer" />
        </div>
      </div>
    </div>
  );
};

export const SkeletonGrid = ({ count = 10 }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 sm:gap-6">
      {Array.from({ length: count }).map((_, index) => (
        <SkeletonCard key={index} />
      ))}
    </div>
  );
};

export default SkeletonCard;
