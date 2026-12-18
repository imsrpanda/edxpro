import React, { useState, useEffect, useRef } from 'react';
import { ResumeData, ThemeConfig } from '../../types/resume';
import { ResumeRenderer } from '../templates/ResumeRenderer';
import { ZoomIn, ZoomOut, Smartphone, BookOpen, Monitor, Printer } from 'lucide-react';

interface ResumePreviewStageProps {
  data: ResumeData;
  theme: ThemeConfig;
  className?: string;
  onPrint?: () => void;
}

const BASE_WIDTH = 850;

export const ResumePreviewStage: React.FC<ResumePreviewStageProps> = ({ 
  data, 
  theme, 
  className = '',
  onPrint
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const resumeRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      return Math.min(window.innerWidth - 24, BASE_WIDTH);
    }
    return BASE_WIDTH;
  });
  const [measuredHeight, setMeasuredHeight] = useState<number>(1150);
  const [isAutoFit, setIsAutoFit] = useState<boolean>(true);
  const [manualZoom, setManualZoom] = useState<number>(100);

  // Measure container and resume dimensions
  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const clientW = containerRef.current.clientWidth;
        if (clientW > 0) {
          setContainerWidth(clientW);
        }
      }
      if (resumeRef.current) {
        setMeasuredHeight(resumeRef.current.offsetHeight);
      }
    };

    updateDimensions();

    const resizeObserver = new ResizeObserver(() => {
      updateDimensions();
    });

    if (containerRef.current) resizeObserver.observe(containerRef.current);
    if (resumeRef.current) resizeObserver.observe(resumeRef.current);

    window.addEventListener('resize', updateDimensions);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', updateDimensions);
    };
  }, [data, theme]);

  // Compute scale: if auto-fit, calculate scale to fit container width cleanly with 8px margin
  const autoFitScale = Math.min(1.0, Math.max(0.18, (containerWidth - 8) / BASE_WIDTH));
  const currentScale = isAutoFit ? autoFitScale : manualZoom / 100;
  const displayPercent = Math.round(currentScale * 100);

  return (
    <div
      ref={containerRef}
      className={`w-full flex flex-col items-center justify-start ${className}`}
    >
      {/* Zoom & View Control Bar */}
      <div className="w-full flex items-center justify-between pb-2.5 text-xs font-mono text-slate-400 print:hidden flex-wrap gap-2">
        {/* Quick View Mode Presets */}
        <div className="flex items-center gap-1 bg-slate-900/90 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setIsAutoFit(true)}
            className={`px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 text-[11px] font-semibold transition-all cursor-pointer ${
              isAutoFit ? 'bg-blue-600 text-white font-bold shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
            title="Fit to Mobile Screen"
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Fit ({Math.round(autoFitScale * 100)}%)</span>
          </button>

          <button
            onClick={() => {
              setIsAutoFit(false);
              setManualZoom(72);
            }}
            className={`px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 text-[11px] font-semibold transition-all cursor-pointer ${
              !isAutoFit && manualZoom === 72 ? 'bg-blue-600 text-white font-bold shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
            title="Comfortable Reading Mode on Mobile"
          >
            <BookOpen className="w-3.5 h-3.5 text-amber-400" />
            <span>Read 72%</span>
          </button>

          <button
            onClick={() => {
              setIsAutoFit(false);
              setManualZoom(100);
            }}
            className={`hidden xs:flex px-2.5 py-1.5 rounded-lg items-center gap-1.5 text-[11px] font-semibold transition-all cursor-pointer ${
              !isAutoFit && manualZoom === 100 ? 'bg-blue-600 text-white font-bold shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
            title="Actual 100% Print Size"
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>100%</span>
          </button>
        </div>

        {/* Stepper Zoom & Optional Print */}
        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-1 bg-slate-900/90 px-2 py-1 rounded-xl border border-slate-800 text-[11px]">
            <button
              onClick={() => {
                setIsAutoFit(false);
                setManualZoom(prev => Math.max(prev - 10, 30));
              }}
              className="p-1 hover:text-white cursor-pointer active:scale-90 transition-transform"
              title="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="w-9 text-center font-bold text-white">{displayPercent}%</span>
            <button
              onClick={() => {
                setIsAutoFit(false);
                setManualZoom(prev => Math.min(prev + 10, 150));
              }}
              className="p-1 hover:text-white cursor-pointer active:scale-90 transition-transform"
              title="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          {onPrint && (
            <button
              onClick={onPrint}
              className="xs:hidden p-2 rounded-xl bg-blue-600 text-white font-bold text-xs flex items-center justify-center active:scale-95 transition-all shadow-md shadow-blue-500/20"
              title="Print / Save PDF"
            >
              <Printer className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Helpful Mobile Zoom Hint */}
      <div className="w-full text-center pb-1 text-[11px] text-slate-500 xs:hidden print:hidden font-sans">
        {isAutoFit 
          ? '📱 Showing full-page view. Tap "Read 72%" to zoom in & read comfortably.' 
          : '🔍 Pan horizontally to view full margins.'}
      </div>

      {/* Scrollable Canvas Stage: Centered when smaller, naturally scrollable from x=0 when zoomed */}
      <div className="w-full overflow-x-auto overflow-y-visible py-2 custom-scrollbar text-center">
        <div
          className="inline-block transition-all duration-150 relative bg-white shadow-2xl rounded-sm print:shadow-none print:m-0 text-left align-top"
          style={{
            width: `${BASE_WIDTH * currentScale}px`,
            height: measuredHeight ? `${measuredHeight * currentScale}px` : 'auto'
          }}
        >
          <div
            ref={resumeRef}
            style={{
              width: `${BASE_WIDTH}px`,
              transform: `scale(${currentScale})`,
              transformOrigin: 'top left',
              position: 'absolute',
              top: 0,
              left: 0
            }}
          >
            <ResumeRenderer data={data} theme={theme} />
          </div>
        </div>
      </div>
    </div>
  );
};
