import React from "react";
import Header from "./components/Header";
import Card from "./components/Card";
import Button from "./components/Button";
import Badge from "./components/Badge";
import Input from "./components/Input";
import Alert from "./components/Alert";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      <Header />

      <main className="mx-auto max-w-3xl p-6">
        <h2 className="mb-2 text-2xl font-bold">Bem-vindo ao MOVA!</h2>
        <p className="mb-6 text-gray-600">
          Organize suas tarefas e acompanhe sua rotina.
        </p>

        <Card titulo="Botões">
          <div className="flex flex-wrap gap-3">
            <Button texto="Adicionar tarefa" />
            <Button texto="Cancelar" tipo="secundario" />
          </div>
        </Card>

        <Card titulo="Status">
          <div className="flex gap-3">
            <Badge texto="Pendente" />
            <Badge texto="Concluída" tipo="verde" />
          </div>
        </Card>

        <Card titulo="Nova tarefa">
          <Input label="Nome da tarefa" placeholder="Ex: Estudar React" />
          <Button texto="Salvar tarefa" />
        </Card>

        <Card titulo="Avisos">
          <div className="mb-3">
            <Alert texto="Tarefa salva com sucesso!" tipo="sucesso" />
          </div>
          <div className="mb-3">
            <Alert texto="Não foi possível salvar." tipo="erro" />
          </div>
          <Alert texto="Confira os dados antes de continuar." tipo="aviso" />
        </Card>
      </main>

      <footer className="bg-gray-200 p-4 text-center">
        <p>Projeto MOVA - Entregável 2</p>
      </footer>
    </div>
  );
}

export default App;