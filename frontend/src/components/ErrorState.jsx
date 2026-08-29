import React from 'react';
import { Film, AlertCircle, RefreshCw, Search } from 'lucide-react';

const ErrorState = ({
  title = 'Something went wrong',
  message = 'We could not fetch the movie data. Please check your connection and try again.',
  onRetry,
  type = 'error'
}) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[350px] p-8 text-center bg-dark-card/40 rounded-2xl border border-slate-800/60 max-w-lg mx-auto my-8 glass-panel">
      <div className={`p-4 rounded-full mb-4 ${type === 'empty' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' : 'bg-rose-500/10 text-rose-500 border border-rose-500/20'}`}>
        {type === 'empty' ? (
          <Search className="w-10 h-10 stroke-[1.5]" />
        ) : (
          <AlertCircle className="w-10 h-10 stroke-[1.5]" />
        )}
      </div>

      <h3 className="text-xl font-bold text-slate-100 mb-2 font-sans tracking-tight">
        {title}
      </h3>
      
      <p className="text-slate-400 text-sm mb-6 max-w-md leading-relaxed">
        {message}
      </p>

      {onRetry && (
        <button
          onClick={onRetry}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-500 hover:to-brand-600 text-white text-sm font-semibold rounded-xl shadow-glow hover:shadow-glow-lg transition-all duration-300 transform active:scale-95 cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" />
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorState;
