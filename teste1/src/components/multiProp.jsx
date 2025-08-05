import React from "react";

const MultiProp = ({ nome, idade, cidade }) => {
    return (
        <div>
            <h1>{nome}, {idade} anos, de {cidade}</h1>
        </div>
    )
}

export default MultiProp