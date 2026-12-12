import { useState } from "react";

import Button from "./components/Button/Button";
import Badge from "./components/Badge/Badge";
import Input from "./components/Input/Input";
import Card from "./components/Card/Card";
import Alert from "./components/Alert/Alert";

function App() {
  const [nome, setNome] = useState("");

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-gray-900 text-white py-10 px-6 text-center">
        <h1 className="text-3xl font-bold mb-2">
          Biblioteca de Componentes UI
        </h1>

        <p className="text-gray-400">
          Componentes reutilizáveis com React e Tailwind CSS
        </p>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-10 space-y-8">
        {/* Botões */}
        <Card
          titulo="Button"
          descricao="Botões reutilizáveis com diferentes variações visuais."
        >
          <div className="flex flex-wrap gap-3">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="danger">Danger</Button>
          </div>
        </Card>

        {/* Badges */}
        <Card
          titulo="Badge"
          descricao="Etiquetas para identificar estados e informações."
        >
          <div className="flex flex-wrap gap-3">
            <Badge variant="success">Sucesso</Badge>
            <Badge variant="error">Erro</Badge>
            <Badge variant="warning">Atenção</Badge>
            <Badge variant="info">Informação</Badge>
          </div>
        </Card>

        {/* Input */}
        <Card
          titulo="Input"
          descricao="Campo de entrada que recebe propriedades para personalização."
        >
          <div className="max-w-md space-y-4">
            <Input
              label="Nome completo"
              placeholder="Digite seu nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
            />

            <p className="text-sm text-gray-500">
              Nome digitado: {nome || "Nenhum nome informado"}
            </p>
          </div>
        </Card>

        {/* Alertas */}
        <Card
          titulo="Alert"
          descricao="Mensagens que apresentam diferentes tipos de notificações."
        >
          <div className="space-y-3">
            <Alert variant="success">Operação realizada com sucesso!</Alert>

            <Alert variant="error">
              Ocorreu um erro ao realizar a operação.
            </Alert>

            <Alert variant="warning">
              Atenção! Verifique as informações antes de continuar.
            </Alert>
          </div>
        </Card>

        {/* Card */}
        <Card
          titulo="Card"
          descricao="Componente reutilizável que organiza conteúdos em blocos visuais."
        >
          <Badge variant="success">Componente ativo</Badge>
        </Card>
      </main>

      <footer className="bg-gray-900 text-gray-400 text-center py-6">
        <p>Atividade de Desenvolvimento em React</p>
        <p className="text-sm mt-1">Desenvolvido por Erick Cabral</p>
      </footer>
    </div>
  );
}

export default App;
