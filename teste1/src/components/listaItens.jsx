import React from "react";

const ListaItens = ({ nome, preco }) => {
    return (
        <div>
            <h2>{nome}</h2>
            <p>Preço: R${preco}</p>
        </div>
    );
};

export default ListaItens;
