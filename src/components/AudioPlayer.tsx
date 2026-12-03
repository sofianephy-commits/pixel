import React, { useState, useRef, useEffect, ChangeEvent } from 'react';
import { Play, Pause, SkipBack, SkipForward, RotateCcw, ChevronDown, Music } from 'lucide-react';

export const AudioPlayer = () => {
  const [delaySeconds, setDelaySeconds] = useState<number>(1);
  const [files, setFiles] = useState<File[]>([]);
  const [fileUrls, setFileUrls] = useState<string[]>([]);
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [isMinimized, setIsMinimized] = useState<boolean>(true);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const urls = files.map(file => URL.createObjectURL(file));
    setFileUrls(urls);
    return () => {
      urls.forEach(url => URL.revokeObjectURL(url));
    };
  }, [files]);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying && fileUrls.length > 0) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex, fileUrls]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      setFiles(selectedFiles);
      setCurrentTrackIndex(0);
      setIsPlaying(false);
      setProgress(0);
      setDuration(0);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setProgress(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleEnded = () => {
    if (currentTrackIndex < files.length - 1) {
      timeoutRef.current = setTimeout(() => {
        setCurrentTrackIndex(prev => prev + 1);
      }, delaySeconds * 1000);
    } else {
      setIsPlaying(false);
      setCurrentTrackIndex(0);
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }
      
      if (e.key.toLowerCase() === 'a') {
        if (files.length > 0) {
          setIsPlaying(prev => !prev);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [files.length]);

  const togglePlay = () => {
    if (files.length === 0) return;
    setIsPlaying(!isPlaying);
  };

  const playFromBeginning = () => {
    if (files.length === 0) return;
    setCurrentTrackIndex(0);
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(true);
  };

  const nextTrack = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (currentTrackIndex < files.length - 1) {
      setCurrentTrackIndex(prev => prev + 1);
      setIsPlaying(true);
    }
  };

  const prevTrack = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (currentTrackIndex > 0) {
      setCurrentTrackIndex(prev => prev - 1);
      setIsPlaying(true);
    }
  };

  const handleDelayChange = (e: ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setDelaySeconds(isNaN(val) ? 0 : val);
  };

  // UI should be consistent with the requested design (Arabic, right-to-left where appropriate)
  return (
    <>
      {isMinimized ? (
        <button
          onClick={() => setIsMinimized(false)}
          title="إظهار المشغل"
          className="fixed right-4 z-[9999] w-12 h-12 bg-white rounded-full shadow-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors no-print print:hidden"
          style={{ bottom: '104px' }}
        >
          <Music size={24} className={isPlaying ? "text-blue-600 animate-pulse" : "text-gray-600"} />
          {isPlaying && (
            <span className="absolute top-1 right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
          )}
        </button>
      ) : (
        <div 
          className="fixed right-4 top-[100px] z-[9999] w-[240px] bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden flex flex-col font-['Calibri'] text-[15.5px] no-print print:hidden"
          dir="rtl"
          style={{ bottom: '104px', top: 'auto', maxHeight: 'calc(100vh - 120px)' }}
        >
          <div className="absolute top-2 left-2 z-10">
            <button
              onClick={() => setIsMinimized(true)}
              className="p-1 bg-gray-50 hover:bg-gray-200 rounded-full text-gray-500 transition-colors"
              title="إخفاء المشغل"
            >
              <ChevronDown size={16} />
            </button>
          </div>
          <div className="p-3 pt-6 flex flex-col gap-3 border-b border-gray-100 shrink-0">
            <div className="flex flex-col gap-1">
          <label className="text-gray-700 font-semibold text-center text-sm">الفاصل الزمني (بالثواني)</label>
          <div className="flex items-center justify-center gap-2">
            <span className="text-gray-500">ثانية</span>
            <input 
              type="number" 
              step="0.5"
              min="0"
              value={delaySeconds}
              onChange={handleDelayChange}
              className="w-20 border border-gray-300 rounded px-2 py-1 text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
              dir="ltr"
            />
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-2 bg-gray-50 p-2 rounded-lg border border-gray-100">
          <div className="flex items-center gap-2 w-full justify-between">
            <span className="text-gray-600 text-sm" dir="ltr">{files.length} files</span>
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="bg-[#111827] text-white px-3 py-1.5 rounded-md hover:bg-gray-800 transition-colors font-semibold text-sm"
            >
              Choose Files
            </button>
          </div>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            multiple 
            accept="audio/*" 
            className="hidden" 
          />
        </div>
        
        {files.length > 0 && (
          <div className="flex flex-col items-center gap-2 mt-2">
            <h3 className="font-bold text-lg text-gray-800 truncate w-full text-center" dir="ltr">
              {files[currentTrackIndex]?.name || 'Unknown'}
            </h3>
            <div className="text-sm text-gray-500 mb-2">
              المقطع {currentTrackIndex + 1} من {files.length} — <span dir="ltr">{formatTime(progress)} / {formatTime(duration)}</span>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-1.5 mb-4 relative">
              <div 
                className="bg-blue-600 h-1.5 rounded-full absolute left-0 top-0 transition-all duration-300"
                style={{ width: `${duration > 0 ? (progress / duration) * 100 : 0}%` }}
              ></div>
            </div>

            <div className="flex items-center justify-between w-full mt-2 px-1">
              <button 
                onClick={playFromBeginning}
                title="تشغيل من البداية"
                className="bg-[#111827] text-white rounded-full p-2 hover:bg-gray-800 transition-colors flex items-center justify-center"
              >
                <RotateCcw size={16} />
              </button>
              
              <button 
                onClick={togglePlay}
                title={isPlaying ? 'إيقاف' : 'متابعة'}
                className="border border-gray-200 rounded-full p-2.5 hover:bg-gray-50 transition-colors flex items-center justify-center"
              >
                {isPlaying ? <Pause size={18} /> : <Play size={18} className="mr-[-2px]" />}
              </button>

              <button 
                onClick={prevTrack}
                disabled={currentTrackIndex === 0}
                title="السابق"
                className="border border-gray-200 rounded-full p-2 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
              >
                <SkipBack size={16} />
              </button>

              <button 
                onClick={nextTrack}
                disabled={currentTrackIndex === files.length - 1}
                title="التالي"
                className="border border-gray-200 rounded-full p-2 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
              >
                <SkipForward size={16} />
              </button>
            </div>
          </div>
        )}
      </div>

      {files.length > 0 && (
        <div className="overflow-y-auto flex-1 p-2 bg-gray-50">
          <ul className="flex flex-col gap-1">
            {files.map((file, idx) => (
              <li 
                key={idx} 
                className={`flex items-center gap-3 p-2 rounded cursor-pointer transition-colors ${idx === currentTrackIndex ? 'bg-blue-50 text-blue-700 font-bold' : 'hover:bg-gray-200 text-gray-700'}`}
                onClick={() => {
                  setCurrentTrackIndex(idx);
                  setIsPlaying(true);
                }}
              >
                <span className="w-6 text-center text-sm">{idx + 1}</span>
                <span className="truncate flex-1 text-right" dir="ltr">{file.name}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
        </div>
      )}

      {fileUrls.length > 0 && (
        <audio
          ref={audioRef}
          src={fileUrls[currentTrackIndex]}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={handleEnded}
          className="hidden"
        />
      )}
    </>
  );
};
