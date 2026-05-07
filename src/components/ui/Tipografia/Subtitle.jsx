import styled from "styled-components"

const SubtitleStyled = styled.h2`
    color: ${({theme}) => theme.colors.corSubtitle};
    font-size: 16px;
    font-weight: 400;
`;

export const Subtitle = ({text}) => {
    return <SubtitleStyled>{text}</SubtitleStyled>
}