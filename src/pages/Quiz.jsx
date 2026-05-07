import { questions } from "../data/questions";
import { QuizCard } from "../components/quiz/QuizCard";
import { Titulo } from "../components/ui/Titulo/Titulo";
import { Subtitle } from "../components/ui/Tipografia/Subtitle";
import { BotaoQuiz } from "../components/ui/Botao/Botao";
import { Navigate, useSearchParams, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { Description } from "../components/ui/Tipografia/Description";
import Image from "../components/ui/Image/Image";

const ImageQuiz = styled.img`
    width: 110px;
    height: 110px;
    border-radius: 50%;
    object-fit: cover;
`;

const DspFlex = styled.div`
    width: 100%;
    display: flex;
    justify-content: space-between;
`;

const HeartsChances = styled.div`
    display: flex;
    gap: 6px;

    i {
        color: ${({theme}) => theme.colors.corBordaBarra};
    }
`;

const Quiz = () => {
    // UseState Query parameters

    const [searchParams] = useSearchParams();
    const name = searchParams.get("name");

    // UseState Quiz funções

    const [quizAcerto, setQuizAcerto] = useState(0);
    const [quizErro, setQuizErro] = useState(0);
    const [quizLifeChance, setQuizLifeChance] = useState(3);
    const [lifeChance, setLifeChance] = useState([
        "fa-solid fa-heart",
        "fa-solid fa-heart",
        "fa-solid fa-heart",
    ]);
    const [estadoQuestion, setEstadoQuestion] = useState(0);

    const filterChoiceQuiz = questions.filter((game) => game.name == name);
    const perguntaAtual = filterChoiceQuiz[0].quiz[estadoQuestion];
    const [respostaClicada, setRespostaClicada] = useState("");

    const [tempoFinalCronometro, setTempoFinalCronometro] = useState("");

    // UseState Cronometro

    const [segTime, setSegTime] = useState(0);
    const [minTime, setMinTime] = useState(0);
    const [horaTime, setHoraTime] = useState(0);

    // useRef 

    const timeIntervalRef = useRef(null);

    // Navigate

    const navigate = useNavigate();

    const botaoClicado = (name) => {
        setRespostaClicada(name)

        if (perguntaAtual.respostaCorreta == name) {
            setQuizAcerto((e) => e + 1);
            setEstadoQuestion((e) => e + 1);
        } else {
            setQuizLifeChance((e) => e - 1);
            setLifeChance(prev => prev.slice(0, -1));
            setQuizErro((e) => e + 1);
        }
    }

    const addZero = (value) => {
        if (value < 10) {
            return "0" + value;
        }

        return value;
    }

    const finishedQuiz = () => {
        const quizInfo = {
            nomeQuiz: name,
            acerto: quizAcerto,
            erro: quizErro,
            tempo: `${addZero(horaTime)}:${addZero(minTime)}:${addZero(segTime)}`,
        }

        navigate(`/quiz/finished?name=${quizInfo.nomeQuiz}&acerto=${quizInfo.acerto}&erro=${quizInfo.erro}&tempo=${quizInfo.tempo}`);
    }

    useEffect(() => {
        timeIntervalRef.current = setInterval(() => {
            setSegTime((seg) => {
                if (seg >= 59) {
                    setMinTime((min) => {
                        if (min >= 59) {
                            setHoraTime((hora) => hora + 1);
                            return 0;
                        }
                        return min + 1;
                    })
                    return 0;
                }
                return seg + 1;
            })
        }, 1000);

        return () => clearInterval(timeIntervalRef.current);
    }, []);

    useEffect(() => {
        if (perguntaAtual == undefined) {
            clearInterval(timeIntervalRef.current);
            finishedQuiz();
        }
    }, [perguntaAtual]);

    useEffect(() => {
        if (quizLifeChance <= 0) {
            navigate('/quiz/failed');
        }
    }, [quizLifeChance]);

    useEffect(() => {
        setRespostaClicada("");
}, [estadoQuestion]);
    

    return (
        <>
            <QuizCard>
                <DspFlex>
                    <Description bold={true} size={17} text={`${addZero(horaTime)}:${addZero(minTime)}:${addZero(segTime)}`}/>
                    <HeartsChances>
                        {lifeChance.map((life) => (
                            <i className={life}></i>
                        ))}
                    </HeartsChances>
                </DspFlex>

                <Image inf={filterChoiceQuiz[0].srcImg} name={filterChoiceQuiz[0].name}/>

                {perguntaAtual !== undefined ? (
                    <>
                        {/* Mostra a pergunta */}
                        <Description text={`${perguntaAtual.pergunta}`} bold={true} size={20}/>

                        {/* Mostra os botões */}
                        {perguntaAtual.opcoes.map((opResp, index) => (
                            <BotaoQuiz 
                                name={opResp} 
                                key={index} 
                                func={botaoClicado}
                                btnCor={respostaClicada == opResp ? "red" : "normal"}
                            />
                        ))}
                    </>
                ) : null}

                <Description text={`${estadoQuestion}/${filterChoiceQuiz[0].quiz.length}`}/>
            </QuizCard>
        </>
    )
}

export default Quiz;