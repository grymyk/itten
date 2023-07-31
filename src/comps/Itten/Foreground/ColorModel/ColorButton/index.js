import React from "react";

function ColorButton(props) {
    let { cls, handleClick, value } = props;

    return (
        <button
            className = { cls }
            onClick = { handleClick }
            value = { value }
        >
        </button>
    )
}

export default ColorButton;
