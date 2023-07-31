import React from 'react';
import ColorModel from "./ColorModel";

function Foreground(props) {
    const { cpColorBtns, setIndexColor } = props;

    return(
        <>
            <h3>foreground</h3>
            <ColorModel
                cpColorBtns = { cpColorBtns }
                setIndexColor = { setIndexColor }
            />
        </>
    );
}

export default Foreground;
