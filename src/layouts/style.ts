import styled, { keyframes } from "styled-components";
export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100vh;
  background-color: #f097c8;

  @media (max-width: 768px) {
    padding: 20px;
    height: 100vh;
    width: 100%;
  }
`;

export const Card = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 500px;
  height: 450px;
  background-color: #fff;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  margin: 20px;
  padding: 10px;
  text-align: center;

  @media (max-width: 768px) {
    width: 100%;
    height: 80vh;
    // padding: 20px;
  }
`;

export const Title = styled.h3`
  font-size: 2.5rem;
  font-style: italic;
  color: #d467a1;
  margin: 10px 0;
`;

export const Img = styled.img`
  width: 100px;
  height: 100px;
  margin-bottom: 20px;
  margin-top: 30px;
`;

export const ButtonWrapper = styled.div`
  display: flex;
  gap: 20px;
  margin-top: 30px;
  justify-content: center;
  align-items: center;
  flex-direction: row;
`;

export const Button = styled.button`
  padding: 10px 20px;
  font-size: 1.2rem;
  color: #fff;
  background-color: #d467a1;
  border: none;
  border-radius: 5px;
  cursor: pointer;

  &:hover {
    background-color: #c0568a;
  }
`;

export const LoveButton = styled.button`
  margin-top: 25px;
  padding: 5px 10px;
  font-size: 1.2rem;
  color: #fff;
  background-color: #d467a1;
  border: none;
  border-radius: 5px;
  cursor: pointer;

  &:hover {
    background-color: #c0568a;
  }
`;

export const Message = styled.p`
  font-size: 1.2rem;
  color: #e21281;
  margin-top: 20px;
`;

const float = keyframes`
  0% { transform: translateY(0) scale(1); opacity: 1; }
  100% { transform: translateY(-200px) scale(1.3); opacity: 0; }
`;

export const Modal = styled.div`
  position: fixed;
  inset: 0;

  background: linear-gradient(135deg, #ff9a9e, #fad0c4, #ffdde1, #fbc2eb);

  display: flex;
  justify-content: center;
  align-items: center;

  overflow: hidden;
  z-index: 1000;

  /* Floating Hearts */
  &::before,
  &::after {
    content: "💖 💕 💗 💘 💓 💞";
    position: absolute;
    font-size: 24px;
    animation: ${float} 6s linear infinite;
  }

  &::before {
    left: 20%;
    bottom: -50px;
  }

  &::after {
    right: 20%;
    bottom: -80px;
    animation-delay: 3s;
  }

  div {
    // background: white;
    padding: 40px;
    border-radius: 20px;
    text-align: center;
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
  }

  button {
    position: absolute;
    top: 20px;
    right: 20px;
    background: transparent;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
  }

  @media (max-width: 768px) {
    div {
      width: 90%;   
    }
`;

export const Photo = styled.img`
  width: 300px;
  height: 300px;
  margin: 20px 45px;
  border-radius: 10%;

  @media (max-width: 768px) {
    width: 80%;
    height: auto;
    margin: 20px 25px;
  }
`;
