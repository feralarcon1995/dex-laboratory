import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';

const wobble = keyframes`
  0%   { transform: rotate(0deg) translateY(0px); }
  15%  { transform: rotate(-12deg) translateY(-6px); }
  30%  { transform: rotate(10deg) translateY(-10px); }
  45%  { transform: rotate(-8deg) translateY(-6px); }
  60%  { transform: rotate(6deg) translateY(-3px); }
  75%  { transform: rotate(-3deg) translateY(-1px); }
  100% { transform: rotate(0deg) translateY(0px); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50%       { transform: translateY(-12px); }
`;

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const pulse = keyframes`
  0%, 100% { opacity: 0.4; transform: scaleX(1); }
  50%       { opacity: 0.15; transform: scaleX(0.85); }
`;

const Page = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 32px 24px;
  gap: 0;
  background: var(--color-background, #f8f8f6);
  position: relative;
  overflow: hidden;
`;

const BallWrap = styled.div`
  position: relative;
  margin-bottom: 8px;
  animation: ${float} 3.2s ease-in-out infinite;
  cursor: pointer;

  &:hover img {
    animation: ${wobble} 0.7s ease-in-out;
  }
`;

const Ball = styled.img`
  width: 140px;
  height: 140px;
  object-fit: contain;
  display: block;
  filter: drop-shadow(0 16px 32px rgba(0,0,0,0.18));

  @media (max-width: 480px) {
    width: 110px;
    height: 110px;
  }
`;

const Shadow = styled.div`
  width: 80px;
  height: 12px;
  background: rgba(0,0,0,0.12);
  border-radius: 50%;
  margin: 0 auto 32px;
  animation: ${pulse} 3.2s ease-in-out infinite;

  @media (max-width: 480px) {
    width: 60px;
  }
`;

const Code = styled.p`
  font-family: 'Sora', 'Barlow Condensed', sans-serif;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--color-primary, #cc0000);
  margin: 0 0 10px;
  animation: ${fadeUp} 0.5s ease-out 0.1s both;
`;

const Title = styled.h1`
  font-family: 'Sora', sans-serif;
  font-size: clamp(2rem, 6vw, 3.2rem);
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--color-text-primary, #111);
  margin: 0 0 12px;
  text-align: center;
  line-height: 1.1;
  animation: ${fadeUp} 0.5s ease-out 0.2s both;
`;

const Subtitle = styled.p`
  font-size: 1rem;
  color: var(--color-text-muted, #888);
  margin: 0 0 36px;
  text-align: center;
  max-width: 340px;
  line-height: 1.5;
  animation: ${fadeUp} 0.5s ease-out 0.3s both;
`;

const HomeButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: 'Sora', 'Barlow Condensed', sans-serif;
  font-weight: 700;
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  background: var(--color-primary, #cc0000);
  color: #fff;
  border: none;
  border-radius: 9999px;
  padding: 12px 28px;
  cursor: pointer;
  transition: opacity 0.15s ease, transform 0.15s ease;
  animation: ${fadeUp} 0.5s ease-out 0.4s both;

  &:hover {
    opacity: 0.88;
    transform: translateY(-1px);
  }

  &:active {
    transform: scale(0.97);
  }

  svg {
    width: 16px;
    height: 16px;
    stroke: currentColor;
    fill: none;
    stroke-width: 2.5;
    flex-shrink: 0;
  }
`;

const Dots = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  opacity: 0.04;

  &::before, &::after {
    content: '';
    position: absolute;
    border-radius: 50%;
    background: var(--color-primary, #cc0000);
  }

  &::before {
    width: 500px;
    height: 500px;
    top: -200px;
    right: -150px;
  }

  &::after {
    width: 300px;
    height: 300px;
    bottom: -100px;
    left: -80px;
  }
`;

const NotFound = () => {
  const navigate = useNavigate();
  const [wobbling, setWobbling] = useState(false);

  const handleBallClick = () => {
    setWobbling(true);
    setTimeout(() => setWobbling(false), 700);
  };

  return (
    <Page>
      <Dots />

      <BallWrap onClick={handleBallClick}>
        <Ball src="/pokeball.png" alt="Pokéball" />
      </BallWrap>

      <Shadow />

      <Code>Error 404</Code>
      <Title>Page not found</Title>
      <Subtitle>
        Looks like this Pokémon escaped. The page you're looking for doesn't exist or has been moved.
      </Subtitle>

      <HomeButton onClick={() => navigate('/')}>
        <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
        Back to Pokédex
      </HomeButton>
    </Page>
  );
};

export default NotFound;