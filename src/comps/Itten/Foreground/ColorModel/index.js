import React from 'react'

import './index.scss'
import ColorButton from "./ColorButton";

function ColorModel(props) {
    const { cpColorBtns, setIndexColor } = props;

    const handleClick = (event) => {
        setIndexColor(event.target.value)
    }

    const textToColor = (color, index) => {
        const { cls, id } = color;

        return <ColorButton
            cls = { cls }
            handleClick = { handleClick }
            key = { index.toString() }
            value = { id }
        />
    }

    const listColorBtn = cpColorBtns.map(textToColor);

    return (
        <div className="rgb">{ listColorBtn }</div>
    )
}

export default ColorModel;
