import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import CraftSection from './components/CraftSection';
import CollectionSection from './components/CollectionSection';
import CTASection from './components/CTASection';
import Scroller from './components/Scroller';

const App = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isMoving, setIsMoving] = useState(false);
  const wrapperRef = useRef(null);
  const sections = [0, 1, 2, 3];

  const goTo = (idx) => {
    if (isMoving) return;
    setIsMoving(true);
    setCurrentIdx(idx);

    if (wrapperRef.current) {
      wrapperRef.current.style.transform = `translateY(-${currentIdx * 100}vh)`;
    }

    setTimeout(() => {
      setIsMoving(false);
    }, 1100);
  };

  useEffect(() => {
    const handleWheel = (e) => {
      if (e.deltaY > 0 && currentIdx < sections.length - 1) {
        goTo(currentIdx + 1);
      } else if (e.deltaY < 0 && currentIdx > 0) {
        goTo(currentIdx - 1);
      }
    };

    let touchStart = 0;
    const handleTouchStart = (e) => {
      touchStart = e.touches[0].clientY;
    };

    const handleTouchEnd = (e) => {
      const touchEnd = e.changedTouches[0].clientY;
      if (touchStart - touchEnd > 50 && currentIdx < sections.length - 1) {
        goTo(currentIdx + 1);
      }
      if (touchEnd - touchStart > 50 && currentIdx > 0) {
        goTo(currentIdx - 1);
      }
    };

    window.addEventListener('wheel', handleWheel);
    window.addEventListener('touchstart', handleTouchStart);
    window.addEventListener('touchend', handleTouchEnd);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [currentIdx, isMoving]);

  useEffect(() => {
    if (wrapperRef.current) {
      wrapperRef.current.style.transform = `translateY(-${currentIdx * 100}vh)`;
    }
  }, [currentIdx]);

  return (
    <div className="App">
      <Header />
      <Scroller currentIdx={currentIdx} goTo={goTo} />
      <div className="main-wrapper" ref={wrapperRef}>
        <div className={`section ${currentIdx === 0 ? 'active' : ''}`}>
          <HeroSection />
        </div>
        <div className={`section ${currentIdx === 1 ? 'active' : ''}`}>
          <CraftSection />
        </div>
        <div className={`section ${currentIdx === 2 ? 'active' : ''}`}>
          <CollectionSection />
        </div>
        <div className={`section ${currentIdx === 3 ? 'active' : ''}`}>
          <CTASection />
        </div>
      </div>
    </div>
  );
};

export default App;
