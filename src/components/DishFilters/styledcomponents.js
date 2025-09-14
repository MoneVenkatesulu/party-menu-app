import Styled from "styled-components";

const MealTypeButton = Styled.button`
    background-color: ${(props) =>
      props.$isSelected ? "#ffbf00" : "transparent"};
    color: ${(props) => (props.$isSelected ? "#ffffff" : "#202020")}; 
    border: 1px solid ${(props) => (props.$isSelected ? "#ffbf00" : "#6a6969")};
    border-radius: 5px;
    padding: 0px 4px;

    @media (width < 576px) {
        font-size: 13px;
    }
`;

export default MealTypeButton;
