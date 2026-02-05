import React from 'react';
import './App.css'; // ✅ ใช้ style จากไฟล์ที่คุณมี

const TooltipExample = () => {
  return (
    <div style={{ padding: '100px' }}>
      <div className="tooltip">
        วางเมาส์ที่นี่
        <span className="tooltiptext">สวัสดี! ฉันคือ tooltip</span>
      </div>
    </div>
  );
};

export default TooltipExample;