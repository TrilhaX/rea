import React, { useState } from "react";

const Contador = () => {
    const [numero, setNumero] = useState(0);

    return (
        <>
            <p>Contador: {numero}</p>
            <button onClick={() => setNumero(numero + 1)}>
                Incrementar
            </button>
            <button onClick={() => setNumero(numero - 1)}>
                Decrementar
            </button>
        </>
    );
};

export default Contador;