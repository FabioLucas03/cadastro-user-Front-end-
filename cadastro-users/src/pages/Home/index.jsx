import {useNavigate} from "react-router-dom";
import { useRef } from "react";
import {Container, Input, Title, Form, ContainerInput,InputLabel } from "./style";
import api from "../../services/api";
import TopBackgroundComponent from "../../components/Button/TopBackground/Index";
import Button from "../../components/Button";

function Home() {

  const navigate = useNavigate();
  const InputName = useRef();
  const InputAge = useRef();
  const InputEmail = useRef();

  const Newuser = async function() {
    try {
      const data = await api.post("/usuarios", {
        email: InputEmail.current.value,
        name: InputName.current.value,
        age: parseInt(InputAge.current.value)
      });

      console.log(data)
      
      // Limpar os campos após o cadastro
      InputName.current.value = '';
      InputAge.current.value = '';
      InputEmail.current.value = '';
      
    } catch (error) {
      console.error('Erro ao cadastrar usuário:', error);
    }
  }

  return (
    <Container>
      <TopBackgroundComponent />
      
      <Form>
        <Title>Cadastro do Usuário</Title>

        <ContainerInput>
          <div>
            <InputLabel>
              Nome<span>*</span>
            </InputLabel>
            <Input type="text" placeholder="Nome do Usuário" ref={InputName}/>
          </div> 
         
          <div>
            <InputLabel>
              Idade<span>*</span>
            </InputLabel>
            <Input type="number" placeholder="Idade do Usuário" ref={InputAge}/>
          </div>
        </ContainerInput>

        <div style={{ width: "100%" }}> 
          <InputLabel>
            Email<span>*</span>
          </InputLabel>
          <Input type="email" placeholder="Email do Usuário" ref={InputEmail}/>
        </div>
         
        <Button type="button" onClick={Newuser} theme= "primary">Cadastrar Usuário</Button>
      </Form>

           <Button 
            type="button" 
            onClick={() => navigate('/lista-de-usuarios')}
        >
            Lista de Usuários
        </Button>

    </Container>
  )
}

export default Home