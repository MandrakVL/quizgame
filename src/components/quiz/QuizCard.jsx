import styled from "styled-components";

export const QuizCard = styled.div`
    width: 1050px;
    height: 550px;
    background: linear-gradient(155deg, ${({theme}) => theme.quiz.corCardPrincipal}, ${({theme}) => theme.quiz.corCardTerciaria}, ${({theme}) => theme.quiz.corCardSegundaria});
    border-radius: 12px;
    border-bottom: 2px solid ${({theme}) => theme.quiz.corQuizCardBorder};
    backdrop-filter: blur(10px); /* efeito de vidro */
  -webkit-backdrop-filter: blur(10px);
    box-shadow: 0px 0px 20px rgba(0, 0, 0, 0.3);
    padding: 2rem;
    
    display: flex;
    align-items: center;
    flex-direction: column;
    gap: 15px;
`;