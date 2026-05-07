import styled from "styled-components";

const ImageStyle = styled.img`
    width: 110px;
    height: 110px;
    border-radius: 50%;
    object-fit: cover;
    border: 2px solid #7259f2;
    box-shadow: 0px 0px 15px rgba(0, 0, 0, 0.2);
    margin-bottom: 0.4rem;
`;

const Image = ({inf, name}) => {
    return <ImageStyle src={inf} alt={name} />
}

export default Image;