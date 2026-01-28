export const DailyBudget = ({value}) => {

    const formater = new Intl.NumberFormat('pt-BR', {style: 'currency', currency: 'BRL'})

    return(
        <p className="text-center font-bold text-[39px]/[120%] text-primary-highlight">{formater.format(value)}</p>
    )
}