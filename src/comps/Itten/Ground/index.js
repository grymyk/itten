import React from 'react';

import './ground.css';

import ColorHolder from "./ColorHolder";

function Ground(props) {
    const { color } = props;

    return(
        <>
            <h2>ground</h2>
            <div className='color_holder_wrap'>
                <ColorHolder
                    wardColor = 'white'
                    color = { color }
                />
                <ColorHolder
                    wardColor = 'black'
                    color = { color }
                />
            </div>
        </>
    );
}

export default Ground;
