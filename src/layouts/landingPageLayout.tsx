import React, { useState } from "react";
import {
  Container,
  Card,
  Title,
  Img,
  ButtonWrapper,
  Button,
  Message,
  LoveButton,
  Modal,
  Photo,
} from "./style";
import confetti from "canvas-confetti";

const LandingLayout: React.FC = () => {
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const [hasMoved, setHasMoved] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [clickedYes, setClickedYes] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const moveButton = () => {
    if (!hasMoved) {
      setHasMoved(true);
    }
    setClickCount((prevCount) => prevCount + 1);
    const randomTop = Math.floor(Math.random() * 500);
    const randomLeft = Math.floor(Math.random() * 500);

    setPosition({
      top: randomTop,
      left: randomLeft,
    });
  };

  const handleYesClick = () => {
    setClickedYes(true);
    confetti({
      particleCount: 300,
      spread: 150,
      origin: { y: 0.6 },
    });
  };

  const handleLoveClick = () => {
    setShowModal(true);
  };

  return (
    <Container>
      <Card>
        {!clickedYes ? (
          <>
            <Img
              src="https://i.pinimg.com/originals/3a/ab/a4/3aaba43976e6fc7f887f813ea5fa0f93.gif"
              alt="Pink heart"
              width="100px"
            />
            <Title>Dear Priya,</Title>
            <Title>Will you be my Valentine?</Title>
            <ButtonWrapper>
              <Button onClick={handleYesClick}>Yes</Button>
              {clickCount < 4 && (
                <Button
                  onClick={moveButton}
                  style={
                    hasMoved
                      ? {
                          position: "absolute",
                          top: position.top,
                          left: position.left,
                        }
                      : undefined
                  }
                >
                  No
                </Button>
              )}
            </ButtonWrapper>
            <Message>
              {clickCount > 3
                ? "Yes Chepochu Kada Puvulo Peti Chusukunta ❤️"
                : ""}
            </Message>
          </>
        ) : (
          <>
            <Title>Thank You</Title>
            <Img src="https://i.pinimg.com/originals/d7/2f/c9/d72fc961a47eec1396864393ff33a566.gif" />
            <Message>Happy Valentines Day Bangaram 💕</Message>
            <Message>Ni raka na Jivitam lo oka adbutham maha adbutham</Message>
            <LoveButton onClick={handleLoveClick}>CLICK HERE</LoveButton>
          </>
        )}
      </Card>
      {showModal && (
        <Modal>
          <div className="modal-content">
            <button onClick={() => setShowModal(false)}>❌</button>
            <h2>My Love 💕</h2>
            <Photo src="/photo.jpeg" alt="photo" />
            <p>You are the best thing that happened to me 💖</p>
            <p>Forever & Always 💍</p>
          </div>
        </Modal>
      )}
    </Container>
  );
};

export default LandingLayout;
