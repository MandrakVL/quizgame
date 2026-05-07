import styled from "styled-components"

const BarraStyle = styled.div`
    width: 75%;
    height: 50px;
    background-color: ${({theme}) => theme.colors.corBarra};
    color: ${({theme}) => theme.colors.corTextoBarra};
    border-bottom: 2px solid ${({theme}) => theme.colors.corBordaBarra};
    border-radius: 24px;
    padding: 1rem;

    display: flex;
    align-items: center;
    justify-content: center;
`;

const BarraUl = styled.ul`
    list-style: none;
    display: flex;
    gap: 25px;

    align-items: center;

    li > span > i {
        margin-right: 4px;
    }
`;

const Barra = () => {
    return (
        <BarraStyle>
            <BarraUl>
                <li>
                    <span>
                        <i class="fa-solid fa-face-grin-wink"></i> 3 jogos disponíveis
                    </span>
                </li>
                <li>
                    <span>
                        <i class="fa-solid fa-circle-question"></i> 20 perguntas
                    </span>
                </li>
                <li>
                    <span>
                        <i class="fa-solid fa-clock"></i> Tempo
                    </span>
                </li>
                <li>
                    <span>
                        <i class="fa-solid fa-heart"></i> 3 Chance
                    </span>
                </li>
            </BarraUl>
        </BarraStyle>
    )
}

export default Barra;