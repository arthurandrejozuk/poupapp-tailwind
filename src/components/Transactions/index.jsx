import { Button } from "../Button"
import { IconCurrency } from "../Icons"
import { Transaction } from "../Transaction"


export const Transactions = () => {
    const transactions = [
        {
            "description": "iFood",
            "value": -20,
            "date": "2024-10-01T00:00:00-03:00"
        },
        {
            "description": "Papelaria Mila",
            "value": -80,
            "date": "2024-10-03T00:00:00-03:00"
        },
        {
            "description": "Freela (2ª parte)",
            "value": 1000,
            "date": "2024-10-03T00:00:00-03:00"
        },
        {
            "description": "Magazine Luiza",
            "value": -300,
            "date": "2024-10-05T00:00:00-03:00"
        }
    ]

    return (
        <section className="flex flex-col gap-2">
            {transactions.map((itemTransaction, index) => {
                return (
                    <Transaction key={index} item={itemTransaction} />
                )
            })}
            <Button>
                <IconCurrency />
                Adicionar transação
            </Button>
        </section>
    )
}