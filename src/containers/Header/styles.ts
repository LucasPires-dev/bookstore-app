import styled from "styled-components";

export const HeaderContainer = styled.header`
    div {
        display: flex;
        justify-content: space-between;
        align-items: center;
    }
`

export const Titulo = styled.h1`
    color: white !important;
`
export const NavMenu = styled.nav`
    display: flex;
`
export const MenuContainer = styled.ul`
    display: block;

    && li {background-color: #1f2937;
        a{
            color: white;
        }
    }

    && li:last-of-type {
        background-color: white;
        padding: 8px !important;
        margin-left: 16px !important;

        a {
            color: #1f2937;
        }
    }

`

export const MenuItem = styled.li`
    display: inline; 
     a {
        font-size: 22px !important;
     }
`