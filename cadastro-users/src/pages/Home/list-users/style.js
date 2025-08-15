import styled from 'styled-components';

export const Container = styled.div`
    background-color: #181f36;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 20px;
    height: 100vh;
    width: 100vw;
    min-height: 100vh;
    gap: 20px;
`;

export const Title = styled.h2`
  color: #fff;
  text-align: center;
  font-size: 38px;
  font-style: normal;
  font-weight: 700;
  margin-bottom: 30px;
`;

export const UsersContainer = styled.div`
  padding: 20px;
  max-width: 1000px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  width: 100%;
  flex: 1;
  overflow-y: auto;
  align-content: start;

  h2 {
    grid-column: 1 / -1;
    color: #fff;
    text-align: center;
    font-size: 32px;
    margin-bottom: 30px;
  }
`;

export const UserCard = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 15px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  height: fit-content;

  &:hover {
    transform: translateY(-3px);
    background: rgba(255, 255, 255, 0.15);
  }

  div {
    flex: 1;
  }

  p {
    color: #fff;
    margin: 0;

    &:first-child {
      font-size: 18px;
      font-weight: 600;
      margin-bottom: 5px;
    }

    &:last-child {
      opacity: 0.8;
      font-size: 14px;
    }
  }
`;

export const TrashIcon = styled.img`
  width: 24px;
  height: 24px;
  cursor: pointer;
  opacity: 0.7;
  transition: opacity 0.3s ease;

  &:hover {
    opacity: 1;
  }
`;

export const Avatar = styled.img`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid rgba(255, 255, 255, 0.3);
`;