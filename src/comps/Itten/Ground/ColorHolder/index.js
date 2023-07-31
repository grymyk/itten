import React from 'react';

import './colorHolder.scss';

function ColorHolder(props) {
    const { color, wardColor } = props;
    const clsForwardBg = 'forward ' + color;
    const clswardBg = 'forward ' + wardColor;

    return (
        <div className="main_bg">
            <div className = { clswardBg }>
                  <div className = { clsForwardBg }> </div>
            </div>
        </div>
    )
}

export default ColorHolder
