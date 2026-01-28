export const Account = ({account}) => {

    const formater = new Intl.NumberFormat('pt-BR', {style: 'currency', currency: 'BRL'})

    return(
        <div className="flex justify-between border-b p-2 border-neutral-header">
            <div>
                <p>{account.bank}</p>
            </div>
            <div className="flex flex-col gap-2 text-start">
                <p>Saldo</p>
                <p>{formater.format(account.balance)}</p>
            </div>
        </div>
    )
}