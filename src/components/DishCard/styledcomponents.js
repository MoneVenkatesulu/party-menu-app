import Styled from "styled-components";

const DishCardImgButton = Styled.button`
    color: ${(props) => (props.$isAdded ? "#ffa500" : "#008000")};
    margin-top: -12px;
    border: none;
    border-radius: 10px;
    background-color: #fff;
    box-shadow: 0px 2px 5px #404040;
    width: 80px;
    font-size: 12px;

    @media (width < 576px) {
        width: 60px;
        height: 18px;
    }
`;

export default DishCardImgButton;
