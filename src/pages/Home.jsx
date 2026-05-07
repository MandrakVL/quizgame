import styled from "styled-components";
import { QuizCard } from "../components/quiz/QuizCard"
import { Botao } from "../components/ui/Botao/Botao";
import { Description } from "../components/ui/Tipografia/Description";
import { Titulo } from "../components/ui/Titulo/Titulo";
import { questions } from "../data/questions";
import { useNavigate } from "react-router-dom";
import Barra from "../components/ui/Barra/Barra";

const QuizCardDescriptions = styled.div`
    margin: 1rem 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
`;

const UlListButtons = styled.ul`
    width: auto;
    border-radius: 20px;
    background-color: #5100ff;
    padding: 0.4rem;
    border-bottom: 3px solid #6720ff;

    display: flex;
    justify-content: center;
    align-items: center;
    list-style: none;
    margin-top: 2rem;
    gap: 25px;

    li {
        height: 120px;
    }
`;


const Home = () => {
    const navigate = useNavigate();

    const botaoClicado = (name) => {
        navigate(`/quiz?name=${name}`)
    }

    return (
        <>
            <QuizCard>
                <Titulo name={"Quiz de jogos"}/>
                <QuizCardDescriptions>

                    <Description text={"Teste seus conhecimentos e descubra se você é realmente um mestre dos jogos."}/>
                    <Description text={"Escolha um jogo abaixo e comece o desafio"}/>

                </QuizCardDescriptions>

                <Barra/>

                <UlListButtons>
                    {questions.map((game, index) => (
                        <li key={index}>
                            <Botao name={game.name} src={game.srcImg} func={botaoClicado}/>
                        </li>
                    ))}
                </UlListButtons>
            </QuizCard>
        </>
    )
}

export default Home;