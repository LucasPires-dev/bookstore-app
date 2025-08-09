import styled from "styled-components";

export const GridProducts = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 1.5rem;
    margin-top: 2rem;

`
export const CardProduct = styled.div`
    background-color: #fff;
    padding: 1rem;
    border-radius: 8px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
    transition: transform 0.2s ease;

    &&:hover {
  transform: translateY(-4px);
}
`

export const CardTitle = styled.h2`
    font-size: 1.4rem;
    font-weight: bold;
    margin: 12px 0 8px;
    height: 58px;  

    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
`

export const CardAuthor = styled.h3`
    font-family: "Montserrat", sans-serif;
    font-weight: 500;
    white-space: nowrap;
    overflow: hidden;           
    text-overflow: ellipsis;
`

export const CardImage = styled.div`
    height: 200px;
    display: flex;
    justify-content: center;
    align-items: center;
   img { 
    height: 100px;
    }
`
export const CardPrice = styled.p`
    font-size: 20px;
`

export const ButtonCard = styled.button`
    width: 100%;
    background-color: white;
    border: #1f2937 2px solid;
    padding: 0;

    a {
        display: block;
        padding: 9.6px 16px;
    }

    &&:hover{
        background-color: #1f2937;
        a { 
            color: white;

        }

    }
`