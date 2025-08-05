import React, { useState } from "react";

const ChangeText = () => {
    const [text, setText] = useState("");
    const [inputValue, setInputValue] = useState("");

    return (
        <>
            <h1>{text}</h1>
            <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
            />
            <button onClick={() => setText(inputValue)}>
                Set Text
            </button>
        </>
    );
};

export default ChangeText;