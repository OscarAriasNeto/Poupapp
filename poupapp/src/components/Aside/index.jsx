import logo from '../../assets/logo.svg'

export const Aside = () => {
    return (
        <aside className='bg-neutral-header max-w-[282px] min-h-screen py-20 px-10 flex flex-col gap-14'>
            <img className='text-neutral-text text-[13px] leading-[120%] text-center' src={logo} alt="Logo da poupapp" />
            <p className='text-neutral-text'>Desenvolvido por Alura. Projeto fictício sem fins comerciais.</p>
        </aside>
    )
} 