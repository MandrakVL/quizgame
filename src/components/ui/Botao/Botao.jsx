import styled from "styled-components"

const BotaoStyled = styled.button`
    background-color: transparent;
    border: none;
    height: 120px;

    img {
        width: 120px;
        height: 120px;
        object-fit: cover;
        cursor: pointer;
        border-radius: 10%;
        transition: 0.7s ease-in-out;

        &:hover {
            transform: scale(90%);
            box-shadow: 0px 0px 25px #2c1758;
        }
    }
`;

const BotaoQuizStyled = styled.button`
    width: 100%;
    height: 40px;
    color: ${({theme}) => theme.quiz.corBotaoTexto};
    /* background: linear-gradient(45deg, ${({theme}) => theme.quiz.corBotaoBackground}, ${({theme}) => theme.quiz.corBotaoBackgroundSegundaria}); */
    background: ${({btnCor}) => btnCor == "normal" ? `linear-gradient(90deg, #5100ff, #6a2eeb)` : "linear-gradient(90deg, #f90000, #530000)"};
    border: none;
    border-radius: 6px;
    font-size: 18px;
    text-align: start;
    padding: 0 1rem;
    cursor: pointer;
`;

const BotaoDecorativeStyle = styled.button`
    background-color: ${({cor}) => cor == true ? "#00FFAE" : "#FF005E"};
    border: none;
    width: auto;
    padding: 0 1rem;
    height: 35px;
    border-radius: 16px;
    font-size: 16px;
    font-weight: 500;
    color: #fff;

    i {
        margin-right: 10px;
        font-size: 16px;
    }
`;

export const Botao = ({name, src, func}) => {
    return <BotaoStyled onClick={() => func(name)}><img src={src} alt={name} /></BotaoStyled>
}

export const BotaoQuiz = ({name, func, btnCor}) => {
    return <BotaoQuizStyled onClick={() => func(name)} btnCor={btnCor}>{name}</BotaoQuizStyled>
}

export const BotaoDecorative = ({name, cor, status}) => {
    return <BotaoDecorativeStyle cor={cor}>
        {status == "acerto" ? (
           <i class="fa-solid fa-face-grin-wink"></i> 
        ) : (
            <i class="fa-solid fa-face-dizzy"></i>
        )}
        {name}
    </BotaoDecorativeStyle>
}