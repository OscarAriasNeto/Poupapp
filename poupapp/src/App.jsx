import { Aside } from "./components/Aside"
import Card from "./components/Card"
import { Container } from "./components/Container"
import { DailyBudget } from "./components/DailyBudget"
import { Main } from "./components/Main"
import { SavingsStatus } from "./components/SavingsStatus"
import { SearchInput } from "./components/Searchinput"
import { TransactionsList } from "./components/TransactionsList"
import { Typography } from "./components/Typography"

function App() {

  return (
<div className="bg-neutral-background min-h-screen">
<Container>
  <Aside />
  <Main>
    <SearchInput name='q' />
  <div>
    <Typography variant="h1">
      Olá, Oscar!
    </Typography>
    <Typography>
      Seja bem-vindo ao seu painel de controle.
    </Typography>
  </div>
  <section className="grid grid-cols-2 items-stretch gap-6">
    <Card>
      <Card.Header>Orçamento diário disponivel</Card.Header>
      <Card.Body>
        <DailyBudget value={200} />
      </Card.Body>
    </Card>

    <Card>
      <Card.Header>Orçamento Progresso de meta financeira</Card.Header>
      <Card.Body>
        <SavingsStatus />
      </Card.Body>
    </Card>

    <Card>
      <Card.Header>Movimentação financeira</Card.Header>
      <Card.Body>
       <TransactionsList />
      </Card.Body>
    </Card>

    <Card>
      <Card.Header>Minhas contas</Card.Header>
      <Card.Body>R$200</Card.Body>
    </Card>
  </section>
  </Main>
</Container>
  </div>
  )
}

export default App
