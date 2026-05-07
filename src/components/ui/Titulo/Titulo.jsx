import styled from "styled-components"

const TituloStyled = styled.h1`
    color: ${({theme}) => theme.colors.corTitulo};
    font-size: 60px;
    text-transform: uppercase;
    font-size: ${({fontSize}) => fontSize == "" ? "60px" : fontSize + "px"};
`;

export const Titulo = ({name, fontSize}) => {
    return <TituloStyled fontSize={fontSize}>{name}</TituloStyled>
}