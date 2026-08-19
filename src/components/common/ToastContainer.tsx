import React from 'react';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useHospital();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        let border = 'border-[#DBD0C5]/15';
        let icon = <Info className="w-4 h-4 text-[#C39A7A] flex-shrink-0" />;

        if (toast.type === 'success') {
          border = 'border-[#7C987D]/40';
          icon = <CheckCircle2 className="w-4 h-4 text-[#7C987D] flex-shrink-0" />;
        } else if (toast.type === 'warning') {
          border = 'border-[#C59A62]/40';
          icon = <AlertTriangle className="w-4 h-4 text-[#C59A62] flex-shrink-0" />;
        } else if (toast.type === 'critical') {
          border = 'border-[#A9685C]/50';
          icon = <AlertTriangle className="w-4 h-4 text-[#A9685C] flex-shrink-0" />;
        }

        return (
          <div
            key={toast.id}
            id={`toast-${toast.id}`}
            className={`pointer-events-auto bg-[#272421] border ${border} rounded-xl p-3.5 shadow-elevated transition-subtle flex items-start gap-3 backdrop-blur-md`}
          >
            {icon}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h5 className="text-xs font-semibold text-[#F2ECE6] truncate">{toast.title}</h5>
                <span className="text-[10px] text-[#81776F] font-mono">{toast.timestamp}</span>
              </div>
              <p className="text-xs text-[#B9AEA4] mt-0.5 leading-relaxed">{toast.message}</p>
            </div>
            <button
              onClick={() => dismissToast(toast.id)}
              className="text-[#81776F] hover:text-[#F2ECE6] p-0.5 rounded transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
