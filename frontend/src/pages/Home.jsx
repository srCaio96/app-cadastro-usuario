import React from "react";
import Main from "../components/main/Main";

export default function Home() {
  return (
    <Main
      icon="home"
      title="Início"
    >
      <div className="display-4">Cadastro de Usuários</div>
      <hr />
      <p className="mb-0">adicionar, listar, alterar e excluir usuários</p>
    </Main>
  );
}
