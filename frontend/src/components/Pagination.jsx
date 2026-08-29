import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Pagination = ({ currentPage = 1, totalPages = 1, onPageChange }) => {
  if (totalPages <= 1) return null;

  // Cap max display pages to prevent huge UI overflow
  const maxDisplayedPages = 5;
  let startPage = Math.max(1, currentPage - Math.floor(maxDisplayedPages / 2));
  let endPage = Math.min(totalPages, startPage + maxDisplayedPages - 1);

  if (endPage - startPage + 1 < maxDisplayedPages) {
    startPage = Math.max(1, endPage - maxDisplayedPages + 1);
  }

  const pageNumbers = [];
  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i);
  }

  const handlePrev = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 my-10 pt-6 border-t border-slate-800/80">
      {/* Page Info */}
      <p className="text-xs text-slate-400 font-medium">
        Showing page <span className="text-slate-100 font-bold">{currentPage}</span> of{' '}
        <span className="text-slate-100 font-bold">{totalPages}</span>
      </p>

      {/* Navigation Buttons */}
      <div className="flex items-center gap-2">
        {/* Previous Button */}
        <button
          onClick={handlePrev}
          disabled={currentPage === 1}
          className="flex items-center gap-1 px-3 py-2 rounded-lg bg-dark-card border border-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-800 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-200"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous</span>
        </button>

        {/* Page Number Buttons */}
        <div className="flex items-center gap-1">
          {startPage > 1 && (
            <>
              <button
                onClick={() => onPageChange(1)}
                className={`w-8 h-8 rounded-lg text-xs font-semibold transition-colors duration-200 ${
                  currentPage === 1
                    ? 'bg-brand-600 text-white shadow-glow'
                    : 'bg-dark-card border border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                1
              </button>
              {startPage > 2 && <span className="text-slate-600 text-xs px-1">...</span>}
            </>
          )}

          {pageNumbers.map((page) => (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`w-8 h-8 rounded-lg text-xs font-semibold transition-colors duration-200 ${
                currentPage === page
                  ? 'bg-brand-600 text-white shadow-glow'
                  : 'bg-dark-card border border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {page}
            </button>
          ))}

          {endPage < totalPages && (
            <>
              {endPage < totalPages - 1 && <span className="text-slate-600 text-xs px-1">...</span>}
              <button
                onClick={() => onPageChange(totalPages)}
                className={`w-8 h-8 rounded-lg text-xs font-semibold transition-colors duration-200 ${
                  currentPage === totalPages
                    ? 'bg-brand-600 text-white shadow-glow'
                    : 'bg-dark-card border border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {totalPages}
              </button>
            </>
          )}
        </div>

        {/* Next Button */}
        <button
          onClick={handleNext}
          disabled={currentPage === totalPages}
          className="flex items-center gap-1 px-3 py-2 rounded-lg bg-dark-card border border-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-800 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-200"
        >
          <span>Next</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
