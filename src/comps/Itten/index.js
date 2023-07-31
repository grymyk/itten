import React, { useState } from 'react';

import './index.scss';

import Ground from './Ground';
import Foreground from "./Foreground";
import CopyRight from '../CopyRight';
import Epigraph from "./Epigraph";

const colors =  ['red', 'green', 'blue', 'gray'];

const updateStyle = (params) => {
    const { cls, colors, index, key } = params;

    const cpArray = [];

    colors.forEach( (color, index) => {
        cpArray.push({
            cls: color,
            id: index
        });
    });

    cpArray[index][key] += cls

    return cpArray;
};

function Itten() {
    const [indexColor, setIndexColor] = useState(0);

    let params = {
        cls: ' clicked',
        colors,
        index: indexColor,
        key: 'cls'
    };

    const cpColorBtns = updateStyle(params);

    const color = colors[indexColor];

    return (
        <>
            <h1>color impact</h1>
            <Epigraph />
            <div className='bg-impact'>
                <Ground
                    color = { color }
                />

                <Foreground
                    cpColorBtns = { cpColorBtns }
                    setIndexColor = { setIndexColor }
                />

            </div>
            <CopyRight />
        </>
    )
}

export default Itten;
