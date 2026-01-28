import { IconSavings } from "../Icons"
import { ProgressBar } from "../ProgressBar"

export const Savings = () => {
    return(
        <div className="flex flex-col gap-8">
            <p className="flex items-center justify-center gap-2 text-secondary-income text-[20px]">
                <IconSavings/>
                Economizar
            </p>
            <ProgressBar percent={20}/>
        </div>
    )
}