import React from 'react';

const Scroller = ({ currentIdx, goTo }) => {
  return (
    <div className="scroller">
      <div className={`dot ${currentIdx === 0 ? 'active' : ''}`} onClick={() => goTo(0)}></div>
      <div className={`dot ${currentIdx === 1 ? 'active' : ''}`} onClick={() => goTo(1)}></div>
      <div className={`dot ${currentIdx === 2 ? 'active' : ''}`} onClick={() => goTo(2)}></div>
      <div className={`dot ${currentIdx === 3 ? 'active' : ''}`} onClick={() => goTo(3)}></div>
    </div>
  );
};

export default Scroller;
