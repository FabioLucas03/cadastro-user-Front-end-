import styled from 'styled-components';

export const Container = styled.div`
    background-color: #181f36;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-evenly;
    padding: 20px;
    height: 100vh;
    width: 100vw;
    min-height: 100vh;
`

export const Title = styled.h2`
color: #fff;
text-align: center;
font-size: 38px;
font-style: normal;
font-weight: 700;
`

// export const TopBackground = styled.div`
// background: linear-gradient(to right, #fe7e5d, #7f3841);
// height: 30vh;
// width: 90vw;
// max-width: 800px;
// border-radius: 30px;

// display: flex;
// align-items: center;
// justify-content: center;

// img{
// max-width: 100%;
// max-height: 100%;
// }
// `

export const Form = styled.form`
display: flex;
flex-direction: column;
align-items: center;
gap: 30px;
max-width: 500px;
width: 100%;
`

export const Input = styled.input`
border-radius: 10px;
border: 1px solid #d2dae2;
background-color: #fff;
padding: 12px 20px;
outline: none;
width: 100%;
`

export const ContainerInput = styled.div`
display: flex;
gap: 110px;
width: 100%;
`

// export const Button = styled.button`
// border: none;
// background: linear-gradient(180deg, #fe7e5d, #FF6378);
// font-size: 16px;
// color: #fff;
// padding: 16px 32px;
// width: fit-content;
// cursor: pointer;
// border-radius: 30px;

// &:hover {
// opacity: 0.8;
// }

// &:active {
// opacity: 0.6;
// }
// `

export const InputLabel = styled.label`
color: #fff;
font-size: 16px;
font-weight: 500;
margin-bottom: 8px;
display: block;

span {
  color: #ff0000;
  font-weight: bold;
}
`
