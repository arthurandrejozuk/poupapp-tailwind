import { IconSearch } from "../Icons"

export const Input = () => {
    return(
        <div className="bg-neutral-surface flex items-center-safe pl-5 rounded-lg gap-2">
            <IconSearch />
            <input placeholder="Procure seu dinheiro..." className="w-full p-4 placeholder:text-neutral-text text-[22px]" type="text" />
        </div>
    )
}