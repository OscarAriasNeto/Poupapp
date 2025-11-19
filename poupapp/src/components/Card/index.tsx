const Card = ({children}) => {
    return (
        <div className="bg-neutral-surface p-8 rounded-b-3xl flex flex-col gap-6">
            {children}
        </div>
    )
}

export const CardHeader = ({children}) => {
    return (
        <div className="bg-neutral-header p-4 text-center rounded-t-3xl text-neutral-text text-xl leading-[120%] font-bold">
            {children}
        </div>
    )
}

export const CardBody = ({children}) => {
    return (
        <div className="py-6 px-4 flex flex-col grow justify-center">
            {children}
        </div>
    )
}

Card.Header = CardHeader
Card.Body = CardBody

export default Card