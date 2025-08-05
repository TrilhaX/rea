import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Saudacao from './components/saudacao'
import MultiProp from './components/multiProp'
import Contador from './components/contador'
import ChangeText from './components/mudarText'
import PropDinamico from './components/PropDinamico'
import ListaItens from './components/listaItens'
import Quiz from './components/quiz'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Saudacao nome="Maria" />
      <Saudacao nome="Carlos" />
      <MultiProp nome="Maria" idade="25" cidade="São Paulo" />
      <Contador />
      <ChangeText />
      <PropDinamico setColor="red" />
      <PropDinamico setColor="blue" />
      <ListaItens nome="Antony" preco="1,00" />
      <Quiz
        enunciado="Qual a capital do Brasil?"
        alternativas={["São Paulo", "Brasília", "Rio de Janeiro", "Salvador", "Manaus"]}
        correta="Brasília"
      />
      <Quiz
        enunciado="Quanto é 7 x 8?"
        alternativas={["54", "56", "58", "60", "64"]}
        correta="56"
      />
      <Quiz
        enunciado="Quem escreveu 'Dom Casmurro'?"
        alternativas={["Machado de Assis", "Carlos Drummond", "Clarice Lispector", "Graciliano Ramos", "Manuel Bandeira"]}
        correta="Machado de Assis"
      />
      <Quiz
        enunciado="Qual é o símbolo químico da água?"
        alternativas={["H2O", "O2", "CO2", "NaCl", "CH4"]}
        correta="H2O"
      />
    </>
  )
}

export default App
