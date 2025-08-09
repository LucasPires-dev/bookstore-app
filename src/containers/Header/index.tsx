import { Link } from "react-router-dom"
import { HeaderContainer, MenuContainer, MenuItem, NavMenu, Titulo } from "./styles"
import { Container } from "../../styles/GlobalStyles"
import { useSelector } from "react-redux"
import type { RootState } from "../../store"

const Header = () => {

    const token = useSelector((state: RootState) => state.token.value)
    return (
       <HeaderContainer>
            <Container>
                <Titulo>Bookstore</Titulo>
                <NavMenu>
                    <MenuContainer>
                        <MenuItem><Link to="/">Home</Link></MenuItem>
                        <MenuItem><Link to="/cart">Carrinho</Link></MenuItem>
                        {token ? <MenuItem><Link to="/">Eu</Link></MenuItem> : <MenuItem><Link to="/login">Login</Link></MenuItem>}
                    </MenuContainer>
                </NavMenu>
            </Container>
       </HeaderContainer>
    )
}

export default Header