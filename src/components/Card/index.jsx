export const Card = ({children}) => {
    return(
        <div className="text-neutral-text flex flex-col w-[435px] ">
            {children}
        </div>
    )
}

export const CardHeader = ({children}) => {
    return(
        <div className="bg-neutral-header py-4 text-center font-bold text-[20px] rounded-t-xl">
            {children}
        </div>
    )
}

export const CardBody = ({children}) => {
    return(
        <div className="bg-neutral-surface p-8 rounded-b-xl grow ">
            {children}            
        </div>
    )
}

Card.Header = CardHeader;
Card.Body = CardBody;
