import { useEffect, useState } from "react";
import { QuizCard } from "../components/quiz/QuizCard";
import { Description } from "../components/ui/Tipografia/Description";
import { Titulo } from "../components/ui/Titulo/Titulo";
import { Navigate, useSearchParams, useNavigate } from "react-router-dom";
import styled from "styled-components";

const Container = styled.div`
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 20px;

    i {
        font-size: 60px;
        color: ${({theme}) => theme.colors.corRoxaPadrao};
    }
`;

const QuizFailed = () => {
    const [contador, setContador] = useState(3);

    const navigate = useNavigate()

    useEffect(() => {
        const intervalTime = setInterval(() => {
            setContador((e) => e - 1);
        }, 1000)
    }, [])

    useEffect(() => {
        if (contador == 0) {
            navigate("/")
        }
    }, [contador])

    return (
        <>
            <QuizCard>
                <Container>
                    <i class="fa-solid fa-face-dizzy"></i>
                    <Titulo name={"Você perdeu!"} fontSize={40}/>
                    <Description text={"Voltando para a página inicial em "+contador+" segundos..."}/>
                </Container>
            </QuizCard>
        </>
    )
}

export default QuizFailed;