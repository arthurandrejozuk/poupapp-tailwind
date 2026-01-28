export const ProgressBar = ({percent}) => {
    return(
        <div className="bg-neutral-background text-center w-full overflow-hidden">
            <div style={{width: `${percent}%`}} className={`bg-primary-highlight p-2 `}>
                {percent}%
            </div>
        </div>
    )
}