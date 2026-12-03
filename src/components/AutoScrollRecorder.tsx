import React, { useState, useEffect, useRef } from "react";
import { Pause, Video, ChevronsDown, RotateCcw } from "lucide-react";

interface AutoScrollRecorderProps {
  /**
   * Custom bottom positioning (defaults to 164px - directly above the audio player at 104px)
   */
  bottom?: string;
  /**
   * Custom right positioning (defaults to 16px / right-4)
   */
  right?: string;
}

export const AutoScrollRecorder: React.FC<AutoScrollRecorderProps> = ({
  bottom = "164px",
}) => {
  const [isScrolling, setIsScrolling] = useState(false);
  const [isAtEnd, setIsAtEnd] = useState(false);

  const animFrameRef = useRef<number | null>(null);
  const scrollPosRef = useRef<number>(0);

  // Smooth recording scroll speed: 1.15 pixels per frame (~69px/sec on 60fps - comfortable, legible screen recording)
  const scrollSpeed = 1.15;

  // Sync scroll position and detect reaching bottom
  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = window.innerHeight;
      const currentY = window.scrollY;
      const atBottom = clientHeight + currentY >= scrollHeight - 8;

      setIsAtEnd(atBottom);

      if (atBottom && isScrolling) {
        setIsScrolling(false);
      }
    };

    const handleUserInteraction = () => {
      scrollPosRef.current = window.scrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("wheel", handleUserInteraction, { passive: true });
    window.addEventListener("touchmove", handleUserInteraction, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("wheel", handleUserInteraction);
      window.removeEventListener("touchmove", handleUserInteraction);
    };
  }, [isScrolling]);

  // RequestAnimationFrame smooth scrolling loop
  useEffect(() => {
    if (!isScrolling) {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      return;
    }

    scrollPosRef.current = window.scrollY;

    const step = () => {
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = window.innerHeight;

      if (clientHeight + scrollPosRef.current >= scrollHeight - 6) {
        setIsScrolling(false);
        setIsAtEnd(true);
        return;
      }

      scrollPosRef.current += scrollSpeed;
      window.scrollTo({
        top: scrollPosRef.current,
        behavior: "instant" as ScrollBehavior,
      });

      animFrameRef.current = requestAnimationFrame(step);
    };

    animFrameRef.current = requestAnimationFrame(step);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isScrolling, scrollSpeed]);

  const toggleScroll = () => {
    if (isAtEnd) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setIsAtEnd(false);
      return;
    }

    setIsScrolling((prev) => !prev);
  };

  return (
    <button
      onClick={toggleScroll}
      title={
        isAtEnd
          ? "وصلت للنهاية • انقر للعودة للأعلى"
          : isScrolling
          ? "إيقاف مؤقت للتمرير التلقائي"
          : "بدء التمرير التلقائي لتسجيل الشاشة"
      }
      className={`fixed right-4 z-[9999] w-12 h-12 rounded-full shadow-lg flex items-center justify-center transition-colors no-print print:hidden cursor-pointer ${
        isAtEnd
          ? "bg-emerald-600 text-white border border-emerald-700 hover:bg-emerald-700"
          : isScrolling
          ? "bg-red-50 text-red-600 border-2 border-red-500 hover:bg-red-100"
          : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
      }`}
      style={{ bottom }}
    >
      {isAtEnd ? (
        <RotateCcw size={22} className="text-white" />
      ) : isScrolling ? (
        <Pause size={22} className="text-red-600" />
      ) : (
        <div className="flex flex-col items-center justify-center -space-y-0.5">
          <Video size={17} className="text-indigo-600" />
          <ChevronsDown size={14} className="text-indigo-600 animate-bounce" />
        </div>
      )}
    </button>
  );
};
