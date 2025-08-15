import api from "../../../services/api";
import { useEffect, useState } from "react";
import {useNavigate} from "react-router-dom";
import { Button } from "../../../components/Button/style";
import TopBackgroundComponent from "../../../components/Button/TopBackground/Index";
import { Container, Title, UsersContainer, UserCard, TrashIcon, Avatar } from "./style";
import Trash from "../../../assets/trash.svg";


function ListUsers() {
const [users, setusers] = useState([]);

useEffect(() => {
  async function fetchUsers() {
    const {data} = await api.get('/usuarios');
    setusers(data);
  }
  fetchUsers();
}, []);

  async function deleteUser(id) {
    try {
      await api.delete(`/usuarios/${id}`);
      setusers(users.filter(user => user.id !== id));
    } catch (error) {
      console.error('Erro ao deletar usuário:', error);
    }
  }

   const navigate = useNavigate();
  return (
  <Container>
    <TopBackgroundComponent />
    
    <UsersContainer>
      <Title>Lista de usuários</Title>
      {users.map(user => (
        <UserCard key={user.id}>
          <Avatar src={`https://avatar.iran.liara.run/public?username=${user.id}`}/>
          <div>
          <p>{user.name}</p>
          <p>{user.email}</p>
          </div>
          <TrashIcon src={Trash} alt="Deletar" onClick={() => deleteUser(user.id)}/>
        </UserCard>
      ))}
    </UsersContainer>
    
    <Button type="button" onClick={() => navigate('/')}>
      Voltar
    </Button>
  </Container>
);
}

export default ListUsers;