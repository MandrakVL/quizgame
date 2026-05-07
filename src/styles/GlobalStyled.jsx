import styled, { createGlobalStyle } from "styled-components";

export const GlobalStyled = createGlobalStyle`
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        font-family: "Google Sans", sans-serif;
    }

    body {
        background-color: ${({theme}) => theme.colors.background};
    }
`;