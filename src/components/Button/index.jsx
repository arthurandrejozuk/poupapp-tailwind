export const Button = ({children, ...rest}) => {
    return(
        <button {...rest} className="flex items-center gap-2 text-[16px] text-neutral-text border border-neutral-text p-2 px-5 rounded-3xl self-center cursor-pointer mt-4">
            {children}
        </button>
    )
}