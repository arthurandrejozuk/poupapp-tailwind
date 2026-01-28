export const Transaction = ({ item }) => {

    const formater = new Intl.NumberFormat('pt-BR', {style: 'currency', currency: 'BRL'})

    const value = item.value > 0 ? 'text-secondary-income' : 'text-secondary-expense'

    return (
        <div className="flex justify-between p-2 border-b-1 border-neutral-header">
            <div className={`${value}`}>
                <p className="font-bold text-[16px]">{item.description}</p>
                <p>{formater.format(item.value)}</p>
            </div>
            <div>
                {new Date(item.date).toLocaleDateString('pt-BR')}
            </div>
        </div>
    )
}