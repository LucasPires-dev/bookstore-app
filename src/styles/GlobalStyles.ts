import styled, { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`
    /* Reset e base */
    body {
    margin: 0;
    font-family: "Roboto", sans-serif;
    background-color: #f9f9f9;
    color: #333;

        h1, h2, h3 {
            font-family: "Inter", sans-serif;
        }
    }

`

export const Container = styled.div`
    width: 1024px;
    margin: 0 auto;
`
export const Title = styled.h2`
    font-size: 28px;
`


export default GlobalStyles
