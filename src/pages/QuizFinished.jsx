import { Navigate, useSearchParams, useNavigate } from "react-router-dom";
import { QuizCard } from "../components/quiz/QuizCard";
import { questions } from "../data/questions";
import Image from "../components/ui/Image/Image";
import { BotaoDecorative } from "../components/ui/Botao/Botao";
import styled from "styled-components";
import { Description } from "../components/ui/Tipografia/Description";
import { Titulo } from "../components/ui/Titulo/Titulo";
import { useEffect, useState } from "react";

const Container = styled.div`
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: start;
    flex-direction: column;
    padding: 3rem 0;
    gap: 30px;
`;

const WrapperButtons = styled.div`
    display: flex;
    gap: 20px;
`;

const QuizFinished = () => {

    // Navigate

    const navigate = useNavigate();

    // Receber os valores do Query parameters.

    const [searchParams] = useSearchParams();
    
    const name = searchParams.get("name");
    const tempo = searchParams.get("tempo");
    const acerto = searchParams.get("acerto");
    const erro = searchParams.get("erro");

    const filterChoiceQuiz = questions.filter((game) => game.name == name);

    // useState

    const [contador, setContador] = useState(10);

    useEffect(() => {
        setInterval(() => {
            setContador((value) => value - 1);
        }, 1000)
    }, []);
    
    const verificarContador = () => {
        if (contador == 0) {
            navigate("/")
        }
    }

    verificarContador();

    return (
        <>
            <QuizCard>
                <Container>
                    <Image inf={"/"+filterChoiceQuiz[0].srcImg} name={filterChoiceQuiz[0].name}/>
                    <Titulo name={"Mandou bem! Quiz concluído com sucesso!"} fontSize={38}/>
                    <WrapperButtons>
                        <BotaoDecorative name={"Acertou: "+ acerto} cor={true} status={"acerto"}/>
                        <BotaoDecorative name={"Errou: "+ erro} status={"erro"} cor={false}/>
                    </WrapperButtons>
                    <Description text={"Você finalizou o quiz em " + tempo + "!"}/>
                    <Description text={"Voltando para a página inicial em "+contador+" segundos..."}/>
                </Container>
            </QuizCard>
        </>
    )
}

export default QuizFinished;