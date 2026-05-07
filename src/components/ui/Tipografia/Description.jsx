import styled from "styled-components"

const DescriptionStyled = styled.p`
    color: ${({theme}) => theme.colors.corDescription};
    font-weight: ${({bold}) => (bold ? "700" : "normal")};
    font-size: ${({size}) => (size !== "" ? size+"px" : "14px")};
`;

export const Description = ({text, bold, size}) => {
    return <DescriptionStyled bold={bold} size={size}>{text}</DescriptionStyled>
}