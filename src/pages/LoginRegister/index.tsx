// src/pages/LoginRegister.tsx
import React, { useState } from "react";
import axios from "axios";
import { Container, FormWrapper, Title, Label, Input, Button, ErrorMsg, Form } from "./styles";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../store";
import { addToken } from "../../features/token/tokenSlice";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../../config";

interface ResponseLogin {
    data: {
      "token": string
    }
}

export default function LoginRegister() {
  const [loginData, setLoginData] = useState({
  "username": "",
  "password": ""
});
  const [registerData, setRegisterData] = useState({
    username: "",
    password: "",
    email: "",
    first_name: "",
    last_name: "",
  });
  const [error, setError] = useState("");

  const LOGIN_URL = `${API_URL}/api/token/`;
  const REGISTER_URL = `${API_URL}/api/users/register/`;

  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res: ResponseLogin = await axios.post(LOGIN_URL, loginData);
      const token =  res.data.token
      dispatch(addToken(token))
      alert("Login bem-sucedido");
      navigate("/");
      setError("");
    } catch (err) {
      setError("Falha no login. Verifique suas credenciais.");
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.post(REGISTER_URL, registerData);
      console.log("Conta criada com sucesso:", res.data);
      setError("");
    } catch (err) {
      setError("Falha ao criar conta. Verifique os dados.");
    }
  };

  return (
    <Container>
      {/* Formulário de Login */}
      <FormWrapper>
        <Title>Entrar</Title>
        <Form onSubmit={handleLogin}>
          <Label>Usuário</Label>
          <Input
            type="text"
            value={loginData.username}
            onChange={(e: { target: { value: any; }; }) => setLoginData({ ...loginData, username: e.target.value })}
          />
          <Label>Senha</Label>
          <Input
            type="password"
            value={loginData.password}
            onChange={(e: { target: { value: any; }; }) => setLoginData({ ...loginData, password: e.target.value })}
          />
          <Button type="submit">Entrar</Button>
        </Form>
      </FormWrapper>

      {/* Formulário de Registro */}
      <FormWrapper>
        <Title>Criar Conta</Title>
        <Form onSubmit={handleRegister}>
          <Label>Usuário</Label>
          <Input
            type="text"
            value={registerData.username}
            onChange={(e: { target: { value: any; }; }) => setRegisterData({ ...registerData, username: e.target.value })}
          />
          <Label>Senha</Label>
          <Input
            type="password"
            value={registerData.password}
            onChange={(e: { target: { value: any; }; }) => setRegisterData({ ...registerData, password: e.target.value })}
          />
          <Label>Email</Label>
          <Input
            type="email"
            value={registerData.email}
            onChange={(e: { target: { value: any; }; }) => setRegisterData({ ...registerData, email: e.target.value })}
          />
          <Label>Primeiro Nome</Label>
          <Input
            type="text"
            value={registerData.first_name}
            onChange={(e: { target: { value: any; }; }) => setRegisterData({ ...registerData, first_name: e.target.value })}
          />
          <Label>Sobrenome</Label>
          <Input
            type="text"
            value={registerData.last_name}
            onChange={(e: { target: { value: any; }; }) => setRegisterData({ ...registerData, last_name: e.target.value })}
          />
          <Button type="submit">Criar Conta</Button>
        </Form>
      </FormWrapper>

      {error && <ErrorMsg>{error}</ErrorMsg>}
    </Container>
  );
}
