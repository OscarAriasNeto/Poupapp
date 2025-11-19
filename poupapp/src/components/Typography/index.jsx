const TAGS = {
    body: 'p',
    h1: 'h1',
    h2: 'h2',
}

const VARIANT_CLASSES = {
    body: 'm-0 text-neutral-text text-base leading-[120%]',
    h1: 'm-0 text-neutral-text text-[31px] leading-[120%]',
    h2: 'm-0 text-neutral-text',
}

export const Typography = ({ variant, children }) => {
    const Component = TAGS[variant] || TAGS.body
    const className = VARIANT_CLASSES[variant] || VARIANT_CLASSES.body
    return (
        <Component className={className}>
            {children}
        </Component>
    )
}