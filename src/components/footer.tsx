
export const Footer = () => {
    return (
        <footer className="mt-20 py-12 border-t border-slate-200 text-center">
            <p className="text-slate-400 text-sm flex items-center justify-center">
                © {new Date().getFullYear()} <img src="/logo.png" className="size-5 ml-3 mr-1 opacity-65" alt="" /> FizPDF. Built for digital efficiency.
            </p>
        </footer>
    )
}
