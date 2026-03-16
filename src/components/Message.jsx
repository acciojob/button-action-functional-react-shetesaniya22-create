import React from "react";
import { useState } from "react";

function Message() {
  const [showPara, setShowPara] = useState(false);
  return (
    <div>
      <button id="click" onClick={() => setShowPara(true)}>
        Click Me
      </button>

      {showPara && (
        <p id="para">
          Hello, I've learnt to use the full-stack evaluation tool. This makes
          me so happy.
        </p>
      )}
    </div>
  );
}

export default Message;
