// src/components/Quiz.jsx
import React, { useState } from "react";

const Quiz = ({ enunciado, alternativas, correta }) => {
    const [respostaSelecionada, setRespostaSelecionada] = useState(null);
    const [verificado, setVerificado] = useState(false);

    const verificarResposta = () => {
        setVerificado(true);
    };

    return (
        <div style={{ border: "1px solid #aaa", padding: "10px", marginBottom: "20px" }}>
            <h3>{enunciado}</h3>
            {alternativas.map((alt, index) => (
                <div key={index}>
                    <label>
                        <input
                            type="radio"
                            name={enunciado}
                            value={alt}
                            onChange={() => setRespostaSelecionada(alt)}
                            disabled={verificado}
                        />
                        {alt}
                    </label>
                </div>
            ))}
            <button onClick={verificarResposta} disabled={verificado || respostaSelecionada === null}>
                Verificar
            </button>

            {verificado && (
                <p style={{ color: respostaSelecionada === correta ? "green" : "red" }}>
                    {respostaSelecionada === correta ? "Correto!" : `Incorreto. Resposta certa: ${correta}`}
                </p>
            )}
        </div>
    );
};

export default Quiz;