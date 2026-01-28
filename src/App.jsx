import { Accounts } from "./components/Accounts";
import { Aside } from "./components/Aside"
import { Button } from "./components/Button";
import { Card } from "./components/Card";
import { Container } from "./components/Container"
import { DailyBudget } from "./components/DailyBudget";
import { IconCurrency, IconSavings } from "./components/Icons";

import { Input } from "./components/Input";
import { Main } from "./components/Main";
import { Salute } from "./components/Salute";
import { Savings } from "./components/Savings";
import { Section } from "./components/Section";
import { Transactions } from "./components/Transactions";



function App() {


  return (
    <div className='bg-neutral-background min-h-screen'>
      <Container>
        <Aside/>
        <Main>
          <Input/>
          <Salute/>
          <Section>
            <Card>
              <Card.Header>
                Orçamento diário disponível:
              </Card.Header>
              <Card.Body>
                <DailyBudget value={200}/>
              </Card.Body>
            </Card>
            <Card>
              <Card.Header>
                Progresso da meta financeira
              </Card.Header>
              <Card.Body>
                <Savings/>
              </Card.Body>
            </Card>
            <Card>
              <Card.Header>
                Movimentação financeira
              </Card.Header>
              <Card.Body>
                <Transactions/>

              </Card.Body>
            </Card>
            <Card>
              <Card.Header>
                Minhas contas
              </Card.Header>
              <Card.Body>
                <Accounts/>
              </Card.Body>
            </Card>
          </Section>
        </Main>
      </Container>
    </div>
  )
}

export default App;
