import { Account } from "../Account"
import { Button } from "../Button"
import { IconBank } from "../Icons"

export const Accounts = () => {

    const banks = [
        {
            "bank": "Anybank",
            "balance": 1200
        },
        {
            "bank": "Bytebank",
            "balance": 800
        },
        {
            "bank": "Switch Bank",
            "balance": 1800
        }
    ]

    return (
        <section className="flex flex-col gap-4">
            {banks.map((bank, index) => {
                return(
                    <Account account={bank} key={index}/>
                )
            })}
            <Button>
                <IconBank/>
                Adicionar conta
            </Button>
        </section>
    )
}